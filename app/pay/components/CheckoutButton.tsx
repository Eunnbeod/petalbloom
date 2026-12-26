
"use client";

import { useState } from "react";
import { usePayment } from "../context/PaymentContext";

export default function CheckoutButton() {
  const { payment, gift } = usePayment();
  const [loading, setLoading] = useState(false);

  async function handleCheckout() {
    if (loading) return;

    if (
      !payment.buyer.fullName.trim() ||
      !payment.buyer.email.trim() ||
      !payment.buyer.phone.trim()
    ) {
      alert("Please complete buyer information.");
      return;
    }

    if (!gift || !gift.template) {
      alert("Gift template is not selected.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch("/api/doku/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          gift,
          payment,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Failed to create payment."
        );
      }

      if (!data.paymentUrl) {
        throw new Error("Payment URL is missing.");
      }

      window.location.href = data.paymentUrl;
    } catch (error) {
      console.error("Checkout error:", error);

      alert(
        error instanceof Error
          ? error.message
          : "Something went wrong."
      );

      setLoading(false);
    }
  }

  return (
    <button
      className="checkoutButton"
      onClick={handleCheckout}
      disabled={loading}
    >
      {loading
        ? "Preparing Payment..."
        : "Continue to Payment →"}
    </button>
  );
}
