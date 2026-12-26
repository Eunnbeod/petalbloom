"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

import {
    getOrderByToken
} from "@/app/pay/lib/orderStorage";

import OpeningFlow from "@/app/gift/opening/components/OpeningFlow";

import { templateRegistry } from "../../templateRegistry";

import type { Order } from "@/app/pay/types";

export default function GiftOpenPage() {

    const params = useParams();

    const token = params.token as string;

    const [mounted, setMounted] =
        useState(false);

    const [order, setOrder] =
        useState<Order | null>(null);

    const [opened, setOpened] =
        useState(false);

    useEffect(() => {

        setMounted(true);

        const foundOrder =
            getOrderByToken(token);

        setOrder(
            foundOrder ?? null
        );

    }, [token]);

    if (!mounted) {

        return (

            <main
                style={{
                    minHeight: "100vh",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                }}
            >
                Loading your gift...
            </main>

        );

    }

    if (!order) {

        return (
            <h1>
                Gift not found.
            </h1>
        );

    }

    if (order.status !== "paid") {
        return (
            <main   
                style={{
                    minHeight: "100vh",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    textAlign: "center",
                    padding: "24px",
                }}
            >
                <div>
                    <h1>Gift Not Available Yet</h1>

                    <p>
                        This gift is waiting for payment confirmation.
                    </p>
                </div>
            </main>
        );
    }

    const now = new Date();

    const expiresAt = new Date(order.expiresAt);

    if (now >= expiresAt) {

        return (

            <main
                style={{
                    minHeight: "100vh",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    textAlign: "center",
                    padding: "24px",
                }}
            >

                <div>

                    <h1>
                        This Gift Has Expired
                    </h1>

                    <p>
                        The access period for this gift has ended.
                    </p>

                </div>

            </main>

        );

    }

    const Template =
        templateRegistry[
            order.gift.template as keyof typeof templateRegistry
        ];

    if (!Template) {

        return (
            <h1>
                Template not found.
            </h1>
        );

    }

    if (opened) {

        return (

            <Template

                gift={order.gift}

            />

        );

    }

    return (

        <OpeningFlow

            gift={order.gift}

            onComplete={() =>
                setOpened(true)
            }

        />

    );

}