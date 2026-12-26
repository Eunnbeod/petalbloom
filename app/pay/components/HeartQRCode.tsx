"use client";

import { useEffect, useState } from "react";
import QRCode from "qrcode";

type HeartQRCodeProps = {
    value: string;
    color: string;
};

type QRMatrix = {
    size: number;
    data: boolean[];
};

export default function HeartQRCode({
    value,
    color,
}: HeartQRCodeProps) {

    const [qr, setQr] = useState<QRMatrix | null>(null);

    useEffect(() => {

        try {

            const generated = QRCode.create(
                value,
                {
                    errorCorrectionLevel: "H",
                }
            );

            setQr({
                size: generated.modules.size,
                data: Array.from(
                    generated.modules.data,
                    Boolean
                ),
            });

        } catch (error) {

            console.error(
                "Heart QR generation error:",
                error
            );

        }

    }, [value]);


    if (!qr) {

        return (
            <div className="heartQRCodeLoading">
                Generating...
            </div>
        );

    }


    /*
     * Decorative QR-like modules
     * for the two heart lobes.
     *
     * These are VISUAL ONLY.
     * The real QR remains untouched.
     */

    const decorativeModules = [];

    const moduleSize = 5;

    for (let row = 0; row < 7; row++) {

        for (let col = 0; col < 7; col++) {

            const distance =
                Math.sqrt(
                    Math.pow(col - 3, 2) +
                    Math.pow(row - 3, 2)
                );

            if (distance <= 3.3) {

                /*
                 * pseudo QR pattern
                 * deterministic, not random
                 */

                const active =
                    (
                        row * 7 +
                        col * 3 +
                        row * col
                    ) % 4 !== 0;

                if (active) {

                    decorativeModules.push(
                        <rect
                            key={`left-${row}-${col}`}
                            x={18 + col * moduleSize}
                            y={25 + row * moduleSize}
                            width={moduleSize - 0.8}
                            height={moduleSize - 0.8}
                            rx="0.7"
                            fill={color}
                        />
                    );

                    decorativeModules.push(
                        <rect
                            key={`right-${row}-${col}`}
                            x={157 + col * moduleSize}
                            y={25 + row * moduleSize}
                            width={moduleSize - 0.8}
                            height={moduleSize - 0.8}
                            rx="0.7"
                            fill={color}
                        />
                    );

                }

            }

        }

    }


    return (

        <div
            className="heartQRCode"
            style={
                {
                    "--heart-color": color,
                } as React.CSSProperties
            }
        >

            <svg
                className="heartQRCanvas"
                viewBox="0 0 210 210"
                xmlns="http://www.w3.org/2000/svg"
            >

                {/* WHITE BACKGROUND */}

                <rect
                    width="210"
                    height="210"
                    fill="white"
                />


                {/* =========================
                    LEFT HEART LOBE
                    ========================= */}

                <g>
                    {decorativeModules}
                </g>


                {/* =========================
                    REAL QR
                    ========================= */}

                <g
                    transform="
                        translate(105 115)
                        rotate(15)
                        translate(-100 -100)
                    "
                >

                    {/* QR white background */}

                    <rect
                        x="-5"
                        y="-5"
                        width={qr.size + 10}
                        height={qr.size + 10}
                        fill="white"
                    />


                    {qr.data.map(
                        (dark, index) => {

                            if (!dark) {
                                return null;
                            }

                            const x =
                                index % qr.size;

                            const y =
                                Math.floor(
                                    index / qr.size
                                );

                            return (
                                <rect
                                    key={`${x}-${y}`}
                                    x={x}
                                    y={y}
                                    width="1"
                                    height="1"
                                    rx="0.18"
                                    fill={color}
                                />
                            );

                        }
                    )}

                </g>


                {/* =========================
                    HEART TIP
                    ========================= */}

                <g>

                    <rect
                        x="98"
                        y="188"
                        width="5"
                        height="5"
                        rx="0.7"
                        fill={color}
                    />

                    <rect
                        x="103"
                        y="193"
                        width="5"
                        height="5"
                        rx="0.7"
                        fill={color}
                    />

                    <rect
                        x="93"
                        y="183"
                        width="5"
                        height="5"
                        rx="0.7"
                        fill={color}
                    />

                </g>

            </svg>

        </div>

    );
}