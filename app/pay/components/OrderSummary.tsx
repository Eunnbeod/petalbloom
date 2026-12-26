"use client";

import { usePayment } from "../context/PaymentContext";

import { calculatePrice } from "../lib/calculatePrice";
import { calculateExpiry } from "../lib/calculateExpiry";
import { formatDate } from "../lib/formatDate";
import { useGiftEditor } from "@/app/gift/context/GiftEditorContext";

export default function OrderSummary() {

    const { payment } = usePayment();

    const price = calculatePrice(payment);

    const expiry = calculateExpiry(payment);

    const { gift } = useGiftEditor();

    const handlePayment = async () => {

        try {

            const orderId = `PB-${Date.now()}`;

            const response = await fetch("/api/doku/create", {

                method: "POST",

                headers: {
                    "Content-Type": "application/json",
                },

                body: JSON.stringify({

                    orderId,

                    amount: price.total,
                    buyer: payment.buyer,

                }),

            });

            const data = await response.json();

            if (!response.ok) {

                console.error(data);

                alert("Payment could not be created.");

                return;

            }

            if (!data.paymentUrl) {
                console.error("Payment URL is missing:", data);
                alert("Payment URL was not received.");
                return;
            }

            window.location.href = data.paymentUrl;

        } catch (error) {

            console.error(
                "Payment error:",
                error
            );

            alert(
                "Something went wrong."
            );

        }

    };


    return (

        <div className="paymentCard">

            <h2>

                Order Summary

            </h2>

            <div className="summaryRow">

                <span>

                    Template

                </span>

                <strong>

                    {gift.template
                        .replaceAll("-", " ")
                        .replace(/\b\w/g, c => c.toUpperCase())}

                </strong>

            </div>

            <div className="summaryRow">

                <span>

                    Duration

                </span>

                <strong>

                    {payment.duration}

                </strong>

            </div>

            <div className="summaryRow">

                <span>

                    Access

                </span>

                <strong>

                    Rp {price.subtotal.toLocaleString("id-ID")}

                </strong>

            </div>

            {price.qrFee > 0 && (

                <div className="summaryRow">

                    <span>

                        Heart QR

                    </span>

                    <strong>

                        Rp {price.qrFee.toLocaleString("id-ID")}

                    </strong>

                </div>

            )}

            {price.discount > 0 && (

                <div className="summaryRow">

                    <span>

                        Voucher

                    </span>

                    <strong style={{color:"#d04f7d"}}>

                        - Rp {price.discount.toLocaleString("id-ID")}

                    </strong>

                </div>

            )}

            <hr/>

            <div className="summaryRow totalRow">

                <span>

                    TOTAL

                </span>

                <strong>

                    Rp {price.total.toLocaleString("id-ID")}

                </strong>

            </div>

            <hr/>

            <div className="summaryInfo">

                <p>

                    Created

                </p>

                <span>

                    {formatDate(expiry.createdAt)}

                </span>

            </div>

            <div className="summaryInfo">

                <p>

                    Expired

                </p>

                <span>

                    {formatDate(expiry.expiresAt)}

                </span>

            </div>

        

        </div>

    );

}