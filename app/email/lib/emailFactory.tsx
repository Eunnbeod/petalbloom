import { EmailPayload } from "../types";

import OrderPending from "../templates/OrderPending";
import PaymentSuccess from "../templates/PaymentSuccess";
import GiftReady from "../templates/GiftReady";

export function emailFactory({

    order,

    template,

}: EmailPayload){

    switch(template){

        case "order-pending":

            return <OrderPending order={order} />;

        case "payment-success":

            return <PaymentSuccess order={order} />;

        case "gift-ready":

            return <GiftReady order={order} />;

        default:

            return null;

    }

}