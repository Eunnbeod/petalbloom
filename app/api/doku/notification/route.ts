
import { NextResponse } from "next/server";
import {
  createHash,
  createHmac,
  timingSafeEqual,
  randomUUID,
} from "crypto";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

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

    // Verify that the notification really comes from DOKU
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

    // Checkout may send FAILED while the buyer
    // is still allowed to choose another payment method.
    if (transactionStatus !== "SUCCESS") {
      return NextResponse.json({
        message: "Notification acknowledged",
      });
    }

    // Find the original order
    const { data: order, error: orderError } =
      await supabaseAdmin
        .from("premium_orders")
        .select("*")
        .eq("id", invoiceNumber)
        .maybeSingle();

    if (orderError) {
      throw orderError;
    }

    if (!order) {
      return NextResponse.json(
        { error: "Order not found" },
        { status: 404 }
      );
    }

    // Check that the paid amount matches our order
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

    // Mark the order as paid only once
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

      if (updateError) {
        throw updateError;
      }

      if (updatedOrder?.paid_at) {
        paidAt = new Date(updatedOrder.paid_at);
      } else {
        // Another notification may have processed this order.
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

    // Check whether the gift has already been created.
    // This makes repeated notifications safe.
    const { data: existingGift, error: giftLookupError } =
      await supabaseAdmin
        .from("premium_gifts")
        .select("id")
        .eq("order_id", invoiceNumber)
        .maybeSingle();

    if (giftLookupError) {
      throw giftLookupError;
    }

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
        // A retry can complete gift creation if this fails.
        // A duplicate order_id is safe to check again.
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
