import { Order, PaymentData, PriceSummary } from "../types";
import { GiftData } from "@/app/gift/context/GiftEditorContext";

export function buildOrder(

    gift: GiftData,

    payment: PaymentData,

    price: PriceSummary,

): Order {

    const createdAt = new Date();

    const expiresAt = new Date(createdAt);

    switch(payment.duration){

        case "daily":
            expiresAt.setDate(expiresAt.getDate()+1);
            break;

        case "weekly":
            expiresAt.setDate(expiresAt.getDate()+7);
            break;

        case "monthly":
            expiresAt.setMonth(expiresAt.getMonth()+1);
            break;

    }

    const token = crypto.randomUUID()

    .replaceAll("-", "")

    .slice(0, 20);

    return{

        id:
            "PB-" +
            crypto.randomUUID()
                .slice(0,8)
                .toUpperCase(),

        gift,

        payment,

        price,

        status:"pending",

        createdAt:
            createdAt.toISOString(),

        expiresAt:
            expiresAt.toISOString(),

       giftToken: token,

        giftLink: `/gift/open/${token}`,

        opened: false,

    };

}