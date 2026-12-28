
import { NextResponse } from "next/server";
import { createHash, createHmac, randomUUID } from "crypto";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

const PRICE = {
  daily: 22000,
  weekly: 38000,
  monthly: 70000,
  qrCustomization: 4000,
};

const VOUCHERS = [
  { code: "WELCOME10", type: "fixed", value: 10000, active: true },
  { code: "LAUNCH20", type: "percent", value: 20, active: true },
] as const;

export async function POST(request: Request) {
  let orderId = "";

  try {
    const body = await request.json();
    const { gift, payment } = body;

    // Validasi data hadiah dan pembeli
    if (
      !gift ||
      typeof gift !== "object" ||
      typeof gift.template !== "string" ||
      !gift.template.trim() ||
      !payment ||
      !payment.buyer ||
      !payment.buyer.fullName?.trim() ||
      !payment.buyer.email?.trim() ||
      !payment.buyer.phone?.trim()
    ) {
      return NextResponse.json(
        { error: "Data hadiah atau pembeli belum lengkap." },
        { status: 400 }
      );
    }

    if (!["daily", "weekly", "monthly"].includes(payment.duration)) {
      return NextResponse.json(
        { error: "Durasi pembayaran tidak valid." },
        { status: 400 }
      );
    }

    if (!["classic", "heart"].includes(payment.qr?.style)) {
      return NextResponse.json(
        { error: "Pilihan QR tidak valid." },
        { status: 400 }
      );
    }

    if (
      typeof payment.qr.color !== "string" ||
      !/^#[0-9A-Fa-f]{6}$/.test(payment.qr.color)
    ) {
      return NextResponse.json(
        { error: "Warna QR tidak valid." },
        { status: 400 }
      );
    }

    // Hitung harga di server
    const subtotal = PRICE[payment.duration as keyof typeof PRICE];

    const qrFee =
      payment.qr.style === "heart"
        ? PRICE.qrCustomization
        : 0;

    const voucherCode =
      typeof payment.voucher === "string"
        ? payment.voucher.trim().toUpperCase()
        : "";

    let discount = 0;

    if (voucherCode) {
      const voucher = VOUCHERS.find(
        (item) => item.code === voucherCode && item.active
      );

      if (!voucher) {
        return NextResponse.json(
          { error: "Kode voucher tidak valid." },
          { status: 400 }
        );
      }

      discount =
        voucher.type === "fixed"
          ? voucher.value
          : Math.round((subtotal * voucher.value) / 100);
    }

    const total = Math.max(subtotal + qrFee - discount, 0);

    if (!Number.isSafeInteger(total) || total <= 0) {
      return NextResponse.json(
        { error: "Total pembayaran tidak valid." },
        { status: 400 }
      );
    }

    // Buat ID pesanan di server
    orderId = `PB-${randomUUID()}`;

    // Simpan pesanan sebelum membuat pembayaran DOKU
    const { error: insertError } = await supabaseAdmin
      .from("premium_orders")
      .insert({
        id: orderId,
        template_id: gift.template,
        buyer: {
          fullName: payment.buyer.fullName.trim(),
          email: payment.buyer.email.trim(),
          phone: payment.buyer.phone.trim(),
        },
        duration: payment.duration,
        voucher: voucherCode,
        discount,
        subtotal,
        qr_fee: qrFee,
        total,
        qr_style: payment.qr.style,
        qr_color: payment.qr.color,
        gift_data: gift,
        status: "pending",
        doku_invoice_number: orderId,
      });

    if (insertError) {
      console.error("Supabase order insert error:", insertError);

      return NextResponse.json(
        { error: "Pesanan gagal disimpan." },
        { status: 500 }
      );
    }

    // Ambil kredensial DOKU dari environment server
    const clientId = process.env.DOKU_CLIENT_ID;
    const secretKey = process.env.DOKU_SECRET_KEY;

    if (!clientId || !secretKey) {
      await supabaseAdmin
        .from("premium_orders")
        .update({ status: "cancelled" })
        .eq("id", orderId);

      return NextResponse.json(
        { error: "Konfigurasi pembayaran belum tersedia." },
        { status: 500 }
      );
    }

    const requestId = randomUUID();
    const requestTimestamp = new Date()
      .toISOString()
      .replace(/\.\d{3}Z$/, "Z");

    const requestTarget = "/checkout/v1/payment";

    const baseUrl = new URL(request.url).origin;

    const requestBody = JSON.stringify({
    order: {
        amount: total,
        invoice_number: orderId,
        callback_url: `${baseUrl}/pay/complete?orderId=${encodeURIComponent(orderId)}`,
        auto_redirect: true,
    },
    payment: {
        payment_due_date: 60,
    },
    });

    const digest = createHash("sha256")
      .update(requestBody)
      .digest("base64");

    const signatureComponent = [
      `Client-Id:${clientId}`,
      `Request-Id:${requestId}`,
      `Request-Timestamp:${requestTimestamp}`,
      `Request-Target:${requestTarget}`,
      `Digest:${digest}`,
    ].join("\n");

    const signature =
      "HMACSHA256=" +
      createHmac("sha256", secretKey)
        .update(signatureComponent)
        .digest("base64");

    const dokuResponse = await fetch(
      `https://api-sandbox.doku.com${requestTarget}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Client-Id": clientId,
          "Request-Id": requestId,
          "Request-Timestamp": requestTimestamp,
          Signature: signature,
        },
        body: requestBody,
      }
    );

    const responseText = await dokuResponse.text();

    let data: any;

    try {
      data = JSON.parse(responseText);
    } catch {
      data = { rawResponse: responseText };
    }

    if (!dokuResponse.ok) {
      console.error("DOKU payment error:", data);

      await supabaseAdmin
        .from("premium_orders")
        .update({ status: "cancelled" })
        .eq("id", orderId);

      return NextResponse.json(
        { error: "DOKU gagal membuat pembayaran." },
        { status: 502 }
      );
    }

    const paymentUrl = data?.response?.payment?.url;

    if (!paymentUrl) {
      console.error("DOKU payment URL missing:", data);

      await supabaseAdmin
        .from("premium_orders")
        .update({ status: "cancelled" })
        .eq("id", orderId);

      return NextResponse.json(
        { error: "URL pembayaran tidak ditemukan." },
        { status: 502 }
      );
    }

    return NextResponse.json({
      paymentUrl,
      orderId,
    });
  } catch (error) {
    console.error("DOKU create error:", error);

    if (orderId) {
      await supabaseAdmin
        .from("premium_orders")
        .update({ status: "cancelled" })
        .eq("id", orderId);
    }

    return NextResponse.json(
      { error: "Terjadi kesalahan pada server." },
      { status: 500 }
    );
  }
}
