import { Order } from "@/app/pay/types";

export type EmailTemplate =

    | "order-pending"

    | "payment-success"

    | "gift-ready";

export interface EmailPayload {

    order: Order;

    template: EmailTemplate;

}