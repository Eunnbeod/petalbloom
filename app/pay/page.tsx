"use client";

import { PaymentProvider } from "./context/PaymentContext";

import TemplateSummary from "./components/TemplateSummary";
import DurationSelector from "./components/DurationSelector";
import QRCustomization from "./components/QRCustomization";
import VoucherCard from "./components/VoucherCard";
import BuyerInformation from "./components/BuyerInformation";
import OrderSummary from "./components/OrderSummary";
import CheckoutButton from "./components/CheckoutButton";
import "./pay.css";


export default function PayPage(){

    return(

        <PaymentProvider>

            <main className="payPage">

                <TemplateSummary/>

                <DurationSelector/>

                <QRCustomization />

                <VoucherCard />

                <BuyerInformation />

                <OrderSummary />

                <CheckoutButton />

            </main>

        </PaymentProvider>

    );

}