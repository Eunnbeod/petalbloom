
import { NextResponse } from "next/server";
import {
  createHash,
  createHmac,
  timingSafeEqual,
  randomUUID,
} from "crypto";

import { supabaseAdmin } from "@/lib/supabaseAdmin";
import { sendPetalBloomEmail } from "@/lib/sendPetalBloomEmail";

export const dynamic = "force-dynamic";

const REQUEST_TARGET = "/api/doku/notification";

function verifySignature(
  rawBody: string,
  headers: Headers,
  secretKey: string,
  expectedClientId: string
) {
  const clientId = headers.get("Client-Id");
  const requestId = headers.get("Request-Id");
  const timestamp = headers.get("Request-Timestamp");
  const receivedSignature = headers.get("Signature");

  if (
    !clientId ||
    !requestId ||
    !timestamp ||
    !receivedSignature ||
    clientId !== expectedClientId
  ) {
    return false;
  }

  const digest = createHash("sha256")
    .update(rawBody)
    .digest("base64");

  const signatureComponent = [
    `Client-Id:${clientId}`,
    `Request-Id:${requestId}`,
    `Request-Timestamp:${timestamp}`,
    `Request-Target:${REQUEST_TARGET}`,
    `Digest:${digest}`,
  ].join("\n");

  const expectedSignature =
    "HMACSHA256=" +
    createHmac("sha256", secretKey)
      .update(signatureComponent)
      .digest("base64");

  const received = Buffer.from(receivedSignature);
  const expected = Buffer.from(expectedSignature);

  return (
    received.length === expected.length &&
    timingSafeEqual(received, expected)
  );
}

function calculateGiftExpiry(
  paidAt: Date,
  duration: string
) {
  const expiry = new Date(paidAt);

  switch (duration) {
    case "daily":
      expiry.setDate(expiry.getDate() + 1);
      break;

    case "weekly":
      expiry.setDate(expiry.getDate() + 7);
      break;

    case "monthly":
      expiry.setMonth(expiry.getMonth() + 1);
      break;

    default:
      throw new Error("Invalid access duration");
  }

  return expiry;
}

export async function POST(request: Request) {
  try {
    const rawBody = await request.text();

    const secretKey = process.env.DOKU_SECRET_KEY;
    const clientId = process.env.DOKU_CLIENT_ID;

    if (!secretKey || !clientId) {
      console.error("DOKU credentials are missing");

      return NextResponse.json(
        { error: "Server configuration error" },
        { status: 500 }
      );
    }

    // 1. Verify DOKU signature
    const isValid = verifySignature(
      rawBody,
      request.headers,
      secretKey,
      clientId
    );

    if (!isValid) {
      return NextResponse.json(
        { error: "Invalid signature" },
        { status: 401 }
      );
    }

    const payload = JSON.parse(rawBody);

    const invoiceNumber = payload?.order?.invoice_number;
    const amount = Number(payload?.order?.amount);
    const transactionStatus = payload?.transaction?.status;

    if (
      typeof invoiceNumber !== "string" ||
      !Number.isFinite(amount)
    ) {
      return NextResponse.json(
        { error: "Invalid notification data" },
        { status: 400 }
      );
    }

    if (transactionStatus !== "SUCCESS") {
      return NextResponse.json({
        message: "Notification acknowledged",
      });
    }

    // 2. Find original order
    const { data: order, error: orderError } =
      await supabaseAdmin
        .from("premium_orders")
        .select("*")
        .eq("id", invoiceNumber)
        .maybeSingle();

    if (orderError) throw orderError;

    if (!order) {
      return NextResponse.json(
        { error: "Order not found" },
        { status: 404 }
      );
    }

    // 3. Validate payment amount
    if (Number(order.total) !== amount) {
      console.error("Payment amount mismatch:", invoiceNumber);

      return NextResponse.json(
        { error: "Payment amount mismatch" },
        { status: 400 }
      );
    }

    if (!order.gift_data || !order.template_id) {
      throw new Error("Order gift data is missing");
    }

    // 4. Mark order as paid only once
    let paidAt = order.paid_at
      ? new Date(order.paid_at)
      : new Date();

    if (order.status !== "paid") {
      if (order.status !== "pending") {
        return NextResponse.json(
          { error: "Order cannot be paid in its current state" },
          { status: 409 }
        );
      }

      const { data: updatedOrder, error: updateError } =
        await supabaseAdmin
          .from("premium_orders")
          .update({
            status: "paid",
            paid_at: paidAt.toISOString(),
            updated_at: new Date().toISOString(),
          })
          .eq("id", invoiceNumber)
          .eq("status", "pending")
          .select("paid_at")
          .maybeSingle();

      if (updateError) throw updateError;

      if (updatedOrder?.paid_at) {
        paidAt = new Date(updatedOrder.paid_at);
      } else {
        const { data: latestOrder, error: latestError } =
          await supabaseAdmin
            .from("premium_orders")
            .select("status, paid_at")
            .eq("id", invoiceNumber)
            .maybeSingle();

        if (latestError) throw latestError;

        if (!latestOrder || latestOrder.status !== "paid") {
          return NextResponse.json(
            { error: "Order status could not be updated" },
            { status: 409 }
          );
        }

        paidAt = new Date(latestOrder.paid_at);
      }
    }

    // 5. Check whether gift already exists
    const { data: existingGift, error: giftLookupError } =
      await supabaseAdmin
        .from("premium_gifts")
        .select("id")
        .eq("order_id", invoiceNumber)
        .maybeSingle();

    if (giftLookupError) throw giftLookupError;

    // 6. Create gift if it does not exist
    if (!existingGift) {
      const giftToken = randomUUID();

      const expiresAt = calculateGiftExpiry(
        paidAt,
        order.duration
      );

      const { error: giftInsertError } =
        await supabaseAdmin
          .from("premium_gifts")
          .insert({
            order_id: invoiceNumber,
            template_id: order.template_id,
            gift_data: order.gift_data,
            gift_token: giftToken,
            access_starts_at: paidAt.toISOString(),
            expires_at: expiresAt.toISOString(),
            opened: false,
          });

      if (giftInsertError) {
        // A concurrent notification may have created it.
        const { data: giftAfterInsert, error: retryError } =
          await supabaseAdmin
            .from("premium_gifts")
            .select("id")
            .eq("order_id", invoiceNumber)
            .maybeSingle();

        if (retryError || !giftAfterInsert) {
          throw giftInsertError;
        }
      }
    }

    // 7. Fetch the actual gift token
    const { data: gift, error: finalGiftError } =
      await supabaseAdmin
        .from("premium_gifts")
        .select("id, gift_token, gift_data")
        .eq("order_id", invoiceNumber)
        .single();

    if (finalGiftError || !gift) {
      throw finalGiftError || new Error("Gift not found");
    }

    // 8. Prepare delivery record.
    // Unique order_id prevents duplicate delivery records.
    const { error: deliveryInsertError } =
      await supabaseAdmin
        .from("premium_deliveries")
        .upsert(
          {
            order_id: invoiceNumber,
            email_status: "pending",
            updated_at: new Date().toISOString(),
          },
          {
            onConflict: "order_id",
            ignoreDuplicates: true,
          }
        );

    if (deliveryInsertError) {
      throw deliveryInsertError;
    }

    // 9. Read buyer email
    const buyer = order.buyer as {
      email?: string;
    } | null;

    const recipientEmail =
      typeof buyer?.email === "string"
        ? buyer.email.trim()
        : "";

    if (
      !recipientEmail ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(recipientEmail)
    ) {
      await supabaseAdmin
        .from("premium_deliveries")
        .update({
          email_status: "failed",
          email_error: "Buyer email is missing or invalid.",
          updated_at: new Date().toISOString(),
        })
        .eq("order_id", invoiceNumber);

      return NextResponse.json({
        message: "Payment processed, but buyer email is invalid.",
      });
    }

    // 10. Claim delivery.
    // Only pending or failed records can be claimed.
    // This prevents concurrent duplicate email sends.
    const { data: claimedDelivery, error: claimError } =
      await supabaseAdmin
        .from("premium_deliveries")
        .update({
          email_status: "sending",
          email_error: null,
          updated_at: new Date().toISOString(),
        })
        .eq("order_id", invoiceNumber)
        .in("email_status", ["pending", "failed"])
        .select("order_id")
        .maybeSingle();

    if (claimError) throw claimError;

    // Already sent, or another notification is sending it.
    if (!claimedDelivery) {
      return NextResponse.json({
        message: "Payment processed. Email already handled.",
      });
    }

    // 11. Build the real gift URL
    const giftLink =
      `https://petalbloom.vercel.app/gift/open/${gift.gift_token}`;

    const giftData = gift.gift_data as {
      receiverName?: string;
      receiver_name?: string;
    } | null;

    const receiverName =
      giftData?.receiverName ||
      giftData?.receiver_name ||
      "there";

    console.log("QR EMAIL CONFIG:", {
      orderId: invoiceNumber,
      qrStyle: order.qr_style,
      qrColor: order.qr_color,
    });

    // 12. Send email.
    // Email failure must not undo a successful payment.
    try {
      await sendPetalBloomEmail({
        to: recipientEmail,
        receiverName,
        giftLink,
        qrStyle:
          order.qr_style === "heart" ? "heart" : "classic",
        qrColor:
          typeof order.qr_color === "string"
            ? order.qr_color
            : "#EC6F9D",
      });

      const { error: sentUpdateError } =
        await supabaseAdmin
          .from("premium_deliveries")
          .update({
            email_status: "sent",
            email_sent_at: new Date().toISOString(),
            email_error: null,
            updated_at: new Date().toISOString(),
          })
          .eq("order_id", invoiceNumber);

      if (sentUpdateError) {
        // The email may already have been sent.
        // Keep the sending status rather than automatically
        // retrying and risking a duplicate email.
        console.error(
          "Email sent, but delivery status update failed:",
          sentUpdateError
        );
      }
    } catch (emailError) {
      console.error(
        "Gift email delivery failed:",
        emailError
      );

      await supabaseAdmin
        .from("premium_deliveries")
        .update({
          email_status: "failed",
          email_error:
            emailError instanceof Error
              ? emailError.message.slice(0, 1000)
              : "Unknown email delivery error",
          updated_at: new Date().toISOString(),
        })
        .eq("order_id", invoiceNumber);
    }

    return NextResponse.json({
      message: "Payment notification processed",
    });
  } catch (error) {
    console.error("DOKU notification error:", error);

    return NextResponse.json(
      { error: "Notification processing failed" },
      { status: 500 }
    );
  }
}
