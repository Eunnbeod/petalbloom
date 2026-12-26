
"use client";

import "./success.css";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

import { getOrderById } from "../lib/orderStorage";

function SuccessContent() {
    const params = useSearchParams();
    const id = params.get("id");

    const [order, setOrder] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!id) {
            setLoading(false);
            return;
        }

        const foundOrder = getOrderById(id);
        setOrder(foundOrder);
        setLoading(false);
    }, [id]);

    const handlePayment = async () => {
        try {
            const response = await fetch("/api/doku/create", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    orderId: order.id,
                    amount: order.price.total,
                    buyer: order.payment.buyer,
                }),
            });

            const data = await response.json();

            if (!response.ok || !data.paymentUrl) {
                alert("Payment could not be created.");
                return;
            }

            window.location.href = data.paymentUrl;
        } catch (error) {
            console.error("Payment error:", error);
            alert("Something went wrong.");
        }
    };

    if (loading) {
        return (
            <main className="successPage">
                <div className="successCard">
                    <p>Loading order...</p>
                </div>
            </main>
        );
    }

    if (!id || !order) {
        return (
            <main className="successPage">
                <div className="successCard">
                    <h2>Order Not Found</h2>
                    <p>We couldn't find your order.</p>
                </div>
            </main>
        );
    }

    return (
        <main className="successPage">
            <div className="successCard">
                <div className="successIcon">🌸</div>

                <h1>Order Created</h1>

                <p className="successSubtitle">
                    Your order has been saved successfully.
                    Payment hasn't been completed yet.
                </p>

                <div className="successDivider" />

                <div className="successRow">
                    <span>Order ID</span>
                    <strong>{order.id}</strong>
                </div>

                <div className="successRow">
                    <span>Template</span>
                    <strong>{order.gift.template}</strong>
                </div>

                <div className="successRow">
                    <span>Buyer</span>
                    <strong>{order.payment.buyer.fullName}</strong>
                </div>

                <div className="successRow">
                    <span>Email</span>
                    <strong>{order.payment.buyer.email}</strong>
                </div>

                <div className="successRow">
                    <span>Total</span>
                    <strong>
                        Rp {order.price.total.toLocaleString("id-ID")}
                    </strong>
                </div>

                <div className="successRow">
                    <span>Status</span>
                    <strong className="pendingStatus">
                        Pending Payment
                    </strong>
                </div>

                <div className="successDivider" />

                <button
                    className="payNowButton"
                    onClick={handlePayment}
                >
                    Continue To Payment →
                </button>
            </div>
        </main>
    );
}

export default function SuccessPage() {
    return (
        <Suspense
            fallback={
                <main className="successPage">
                    <div className="successCard">
                        <p>Loading order...</p>
                    </div>
                </main>
            }
        >
            <SuccessContent />
        </Suspense>
    );
}
