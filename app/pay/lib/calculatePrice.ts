import { PRICE } from "../config/prices";
import { PaymentData, PriceSummary } from "../types";

export function calculatePrice(
    payment: PaymentData
): PriceSummary {

    let subtotal = 0;

    switch (payment.duration) {

        case "daily":
            subtotal = PRICE.daily;
            break;

        case "weekly":
            subtotal = PRICE.weekly;
            break;

        case "monthly":
            subtotal = PRICE.monthly;
            break;

    }

    const qrFee =

        payment.qr.style === "heart"

            ? PRICE.qrCustomization

            : 0;

    const total = Math.max(

        subtotal +

        qrFee -

        payment.discount,

        0

    );

    return {

        subtotal,

        qrFee,

        discount: payment.discount,

        total,

    };

}