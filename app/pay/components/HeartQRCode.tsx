
"use client";

import { useEffect, useState } from "react";
import { generateHeartQR } from "@/lib/heartQrRenderer";

type HeartQRCodeProps = {
    value: string;
    color: string;
};

export default function HeartQRCode({
    value,
    color,
}: HeartQRCodeProps) {

    const [svg, setSvg] = useState("");

    useEffect(() => {
        let isActive = true;

        async function createQR() {
            try {
                const generated = await generateHeartQR({
                    value,
                    color,
                    background: "#FFFFFF",
                });

                if (isActive) {
                    setSvg(generated);
                }

            } catch (error) {
                console.error(
                    "Heart QR generation error:",
                    error
                );

                if (isActive) {
                    setSvg("");
                }
            }
        }

        createQR();

        return () => {
            isActive = false;
        };

    }, [value, color]);

    if (!svg) {
        return (
            <div className="heartQRCodeLoading">
                Generating...
            </div>
        );
    }

    return (
        <div
            className="heartQRCode"
            style={
                {
                    "--heart-color": color,
                } as React.CSSProperties
            }
            dangerouslySetInnerHTML={{
                __html: svg,
            }}
        />
    );
}
