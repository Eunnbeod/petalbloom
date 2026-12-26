"use client";

import { createContext, useContext, useState } from "react";

import { PaymentData } from "../types";

import { useGiftEditor } from "@/app/gift/context/GiftEditorContext";

import type { GiftData } from "@/app/gift/context/GiftEditorContext";

const defaultPayment: PaymentData = {
    template: "",
    duration: "daily",
    voucher: "",
    discount: 0,

    buyer: {
        fullName: "",
        email: "",
        phone: "",
    },

    qr: {
        style: "classic",
        color: "#EC6F9D",
    },
};

type PaymentContextType = {

    payment: PaymentData;

    setPayment: React.Dispatch<React.SetStateAction<PaymentData>>;

    gift: GiftData;

};

const PaymentContext = createContext<PaymentContextType | null>(null);

export function PaymentProvider({

    children,

}: {

    children: React.ReactNode;

}) {

    const [payment, setPayment] = useState(defaultPayment);

    const { gift } = useGiftEditor();

    return (

        <PaymentContext.Provider
        

            value={{

                payment,

                setPayment,

                gift,

            }}

        >

            {children}

        </PaymentContext.Provider>

    );

}

export function usePayment() {

    const context = useContext(PaymentContext);

    if (!context) {

        throw new Error("PaymentProvider missing");

    }

    return context;

}