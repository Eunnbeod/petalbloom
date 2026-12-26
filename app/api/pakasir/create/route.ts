import { NextResponse } from "next/server";

export async function POST(request: Request) {

    try {

        const body = await request.json();

        const {
            orderId,
            amount,
        } = body;

        if (!orderId || !amount) {

            return NextResponse.json(
                {
                    error: "Missing orderId or amount"
                },
                {
                    status: 400
                }
            );

        }

        const project = process.env.PAKASIR_PROJECT;

        if (!project) {

            return NextResponse.json(
                {
                    error: "Pakasir project is missing"
                },
                {
                    status: 500
                }
            );

        }

        const paymentUrl =
            `https://app.pakasir.com/pay/${project}/${amount}?order_id=${orderId}`;

        return NextResponse.json({
            paymentUrl
        });

    } catch (error) {

        console.error(error);

        return NextResponse.json(
            {
                error: "Internal server error"
            },
            {
                status: 500
            }
        );

    }

}