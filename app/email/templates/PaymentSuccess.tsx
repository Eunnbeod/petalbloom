import EmailLayout from "../components/EmailLayout";

import EmailButton from "../components/EmailButton";

import EmailInfoCard from "../components/EmailInfoCard";

import { Order } from "@/app/pay/types";

type Props={

    order:Order;

};

export default function PaymentSuccess({

    order,

}:Props){

return(

<EmailLayout>

<h1
style={{

color:"#EC6F9D"

}}

>

Payment Successful 🎉

</h1>

<p>

Hello <strong>{order.payment.buyer.fullName}</strong>,

<br/><br/>

We've received your payment.

Your gift is now ready to be opened.

</p>

<div style={{marginTop:30}}>

<EmailInfoCard

label="Order ID"

value={order.id}

/>

<EmailInfoCard

label="Template"

value={order.gift.template}

/>

<EmailInfoCard

label="Status"

value="Paid"

/>

</div>

<EmailButton

title="Open Your Gift"

url={`https://petalbloom.id/gift/open/${order.id}`}

/>

</EmailLayout>

);

}