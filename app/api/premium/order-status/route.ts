
import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const orderId = searchParams.get("orderId");

    if (
      !orderId ||
      !/^PB-[0-9a-f-]{36}$/i.test(orderId)
    ) {
      return NextResponse.json(
        { error: "ID pesanan tidak valid." },
        { status: 400 }
      );
    }

    const { data: order, error: orderError } =
      await supabaseAdmin
        .from("premium_orders")
        .select("id, status, gift_data, qr_style, qr_color")
        .eq("id", orderId)
        .maybeSingle();

    if (orderError) {
      console.error("Order status error:", orderError);
      return NextResponse.json(
        { error: "Gagal memeriksa pesanan." },
        { status: 500 }
      );
    }

    if (!order) {
      return NextResponse.json(
        { error: "Pesanan tidak ditemukan." },
        { status: 404 }
      );
    }

    if (order.status !== "paid") {
      return NextResponse.json({
        status: order.status,
        ready: false,
      });
    }

    const { data: gift, error: giftError } =
      await supabaseAdmin
        .from("premium_gifts")
        .select("gift_token")
        .eq("order_id", orderId)
        .maybeSingle();

    if (giftError) {
      console.error("Gift lookup error:", giftError);
      return NextResponse.json(
        { error: "Gagal memeriksa hadiah." },
        { status: 500 }
      );
    }

    if (!gift?.gift_token) {
      return NextResponse.json({
        status: "paid",
        ready: false,
      });
    }

    const receiverName =
      order.gift_data?.receiverName ||
      order.gift_data?.receiver_name ||
      "Someone special";

    return NextResponse.json({
        status: "paid",
        ready: true,
        receiverName,
        giftLink: `https://petalbloom.vercel.app/gift/open/${gift.gift_token}`,
        qrStyle: order.qr_style,
        qrColor: order.qr_color,
    });
  } catch (error) {
    console.error("Order status API error:", error);

    return NextResponse.json(
      { error: "Terjadi kesalahan pada server." },
      { status: 500 }
    );
  }
}
