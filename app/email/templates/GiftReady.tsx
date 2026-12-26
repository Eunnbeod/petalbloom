import EmailLayout from "../components/EmailLayout";
import EmailButton from "../components/EmailButton";
import EmailInfoCard from "../components/EmailInfoCard";

import { Order } from "@/app/pay/types";

type Props = {

    order: Order;

};

export default function GiftReady({

    order,

}: Props){

    return(

        <EmailLayout>

            <h1
                style={{
                    color:"#EC6F9D",
                }}
            >

                Your Gift is Ready 💐

            </h1>

            <p>

                Hi <strong>{order.payment.buyer.fullName}</strong>,

                <br/><br/>

                Everything is ready!

                Your digital bouquet is waiting to be opened.

            </p>

            <div style={{marginTop:30}}>

                <EmailInfoCard

                    label="Template"

                    value={order.gift.template}

                />

                <EmailInfoCard

                    label="Receiver"

                    value={order.gift.receiver}

                />

                <EmailInfoCard

                    label="Order"

                    value={order.id}

                />

            </div>

            <EmailButton

                title="Open Gift"

                url={`https://petalbloom.id/gift/open/${order.id}`}

            />

        </EmailLayout>

    );

}