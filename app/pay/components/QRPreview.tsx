"use client";

import { QRCodeSVG } from "qrcode.react";

import { usePayment } from "../context/PaymentContext";

import HeartQRCode from "./HeartQRCode";


export default function QRPreview() {

    const { payment } = usePayment();

    const previewLink =
        "https://petalbloom.id/demo";

    const isHeart =
        payment.qr.style === "heart";


    return (

        <div className="qrPreviewCard">

            {isHeart ? (

                <HeartQRCode
                    value={previewLink}
                    color={payment.qr.color}
                />

            ) : (

                <div className="qrVisual">

                    <QRCodeSVG
                        value={previewLink}
                        size={190}
                        fgColor={
                            payment.qr.color
                        }
                        bgColor="#ffffff"
                        level="H"
                        includeMargin={true}
                    />

                </div>

            )}


            <p>

                {isHeart
                    ? "Heart QR Preview"
                    : "Classic QR Preview"
                }

            </p>

        </div>

    );
}