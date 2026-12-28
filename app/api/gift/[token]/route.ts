
import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

export const dynamic = "force-dynamic";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ token: string }> }
) {
  try {
    const { token } = await params;

    if (!token || token.length > 100) {
      return NextResponse.json(
        { error: "Invalid gift token" },
        { status: 400 }
      );
    }

    const { data: gift, error } = await supabaseAdmin
      .from("premium_gifts")
      .select(`
        template_id,
        gift_data,
        access_starts_at,
        expires_at,
        opened,
        premium_orders!inner(status)
      `)
      .eq("gift_token", token)
      .maybeSingle();

    if (error) throw error;

    if (!gift) {
      return NextResponse.json(
        { error: "Gift not found" },
        { status: 404 }
      );
    }

    const order = Array.isArray(gift.premium_orders)
      ? gift.premium_orders[0]
      : gift.premium_orders;

    if (!order || order.status !== "paid") {
      return NextResponse.json(
        { error: "Gift payment is not confirmed" },
        { status: 403 }
      );
    }

    const now = Date.now();

    if (
      (gift.access_starts_at &&
        now < new Date(gift.access_starts_at).getTime()) ||
      (gift.expires_at &&
        now >= new Date(gift.expires_at).getTime())
    ) {
      return NextResponse.json(
        { error: "Gift has expired or is not active yet" },
        { status: 410 }
      );
    }

    return NextResponse.json({
      gift: {
        template_id: gift.template_id,
        gift_data: gift.gift_data,
        expires_at: gift.expires_at,
        opened: gift.opened,
      },
    });

  } catch (error) {
    console.error("Gift lookup error:", error);

    return NextResponse.json(
      { error: "Unable to load gift" },
      { status: 500 }
    );
  }
}


export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ token: string }> }
) {
  try {
    const { token } = await params;

    if (!token || token.length > 100) {
      return NextResponse.json(
        { error: "Invalid gift token" },
        { status: 400 }
      );
    }

    const { data: gift, error } = await supabaseAdmin
      .from("premium_gifts")
      .select(`
        id,
        access_starts_at,
        expires_at,
        premium_orders!inner(status)
      `)
      .eq("gift_token", token)
      .maybeSingle();

    if (error) throw error;

    if (!gift) {
      return NextResponse.json(
        { error: "Gift not found" },
        { status: 404 }
      );
    }

    const order = Array.isArray(gift.premium_orders)
      ? gift.premium_orders[0]
      : gift.premium_orders;

    if (!order || order.status !== "paid") {
      return NextResponse.json(
        { error: "Payment not confirmed" },
        { status: 403 }
      );
    }

    const now = Date.now();

    if (
      (gift.access_starts_at &&
        now < new Date(gift.access_starts_at).getTime()) ||
      (gift.expires_at &&
        now >= new Date(gift.expires_at).getTime())
    ) {
      return NextResponse.json(
        { error: "Gift is not active" },
        { status: 410 }
      );
    }

    const { error: updateError } = await supabaseAdmin
      .from("premium_gifts")
      .update({ opened: true })
      .eq("id", gift.id);

    if (updateError) throw updateError;

    return NextResponse.json({
      success: true,
      opened: true,
    });

  } catch (error) {
    console.error("Gift opened update error:", error);

    return NextResponse.json(
      { error: "Unable to update gift status" },
      { status: 500 }
    );
  }
}

