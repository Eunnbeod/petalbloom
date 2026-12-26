"use client";

import { useState } from "react";

import { vouchers } from "../config/vouchers";
import { usePayment } from "../context/PaymentContext";

export default function VoucherCard() {

    const { payment, setPayment } = usePayment();

    const [input, setInput] = useState("");

    const [status, setStatus] = useState("");

    const applyVoucher = () => {

        const voucher = vouchers.find(

            (v) =>
                v.code.toLowerCase() === input.toLowerCase() &&
                v.active

        );

        if (!voucher) {

            setStatus("Invalid voucher code");

            setPayment({

                ...payment,

                voucher: "",

                discount: 0,

            });

            return;

        }

        let discount = 0;

        if (voucher.type === "fixed") {

            discount = voucher.value;

        } else {

            const basePrice =

                payment.duration === "daily"
                    ? 22000
                    : payment.duration === "weekly"
                    ? 38000
                    : 70000;

            discount = Math.round(

                (basePrice * voucher.value) / 100

            );

        }

        setPayment({

            ...payment,

            voucher: voucher.code,

            discount,

        });

        setStatus("Voucher applied successfully");

    };

    return (

        <div className="paymentCard">

            <h2>

                Voucher

            </h2>

            <div className="voucherRow">

                <input

                    className="voucherInput"

                    placeholder="Enter voucher code"

                    value={input}

                    onChange={(e) =>
                        setInput(e.target.value)
                    }

                />

                <button

                    className="applyVoucherButton"

                    onClick={applyVoucher}

                >

                    Apply

                </button>

            </div>

            {status && (

                <p className="voucherStatus">

                    {status}

                </p>

            )}

            {payment.voucher && (

                <div className="voucherSuccess">

                    ✓ {payment.voucher}

                    <span>

                        -Rp{" "}

                        {payment.discount.toLocaleString("id-ID")}

                    </span>

                </div>

            )}

        </div>

    );

}