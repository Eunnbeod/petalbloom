import EmailLayout from "../components/EmailLayout";
import EmailButton from "../components/EmailButton";
import EmailInfoCard from "../components/EmailInfoCard";

import { Order } from "@/app/pay/types";

type Props = {

    order: Order;

};

export default function OrderPending({

    order,

}: Props){

    return(

        <EmailLayout>

            <h1
                style={{

                    color:"#EC6F9D",

                    marginBottom:"10px",

                }}
            >

                Thank you for your order 🌸

            </h1>

            <p
                style={{

                    color:"#666",

                    lineHeight:1.8,

                }}
            >

                Hi <strong>{order.payment.buyer.fullName}</strong>,

                <br/><br/>

                We've successfully received your order.

                Complete your payment before your order expires.

            </p>

            <div style={{marginTop:"32px"}}>

                <EmailInfoCard

                    label="Order ID"

                    value={order.id}

                />

                <EmailInfoCard

                    label="Template"

                    value={order.gift.template}

                />

                <EmailInfoCard

                    label="Duration"

                    value={order.payment.duration}

                />

                <EmailInfoCard

                    label="Total"

                    value={`Rp ${order.price.total.toLocaleString("id-ID")}`}

                />

                <EmailInfoCard

                    label="Expires"

                    value={new Date(order.expiresAt).toLocaleString("id-ID")}

                />

            </div>

            <EmailButton

                title="Continue Payment"

                url={`https://petalbloom.id/pay/checkout?id=${order.id}`}

            />

        </EmailLayout>

    );

}