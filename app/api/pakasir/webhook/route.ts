import { NextResponse } from "next/server";

export async function POST(request: Request) {
    try {

        const data = await request.json();

        console.log("Pakasir webhook:", data);

        return NextResponse.json({
            success: true,
        });

    } catch (error) {

        console.error("Webhook error:", error);

        return NextResponse.json(
            {
                error: "Invalid webhook",
            },
            {
                status: 400,
            }
        );

    }
}