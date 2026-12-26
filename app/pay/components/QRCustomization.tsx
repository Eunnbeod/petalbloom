"use client";

import { usePayment } from "../context/PaymentContext";

import QRPreview from "./QRPreview";

const colors = [
  "#EC6F9D",
  "#F5A3BF",
  "#B57EDC",
  "#74A9FF",
  "#7BCFA5",
  "#222222",
];

export default function QRCustomization() {

  const { payment, setPayment } = usePayment();

  

  return (

    <div className="payCard">

      <h2>QR Customization</h2>

      <p className="payDescription">

        Personalize your QR Code.

      </p>

      <div className="qrStyleGrid">

        <button
          className={
            payment.qr.style === "classic"
              ? "qrStyleButton active"
              : "qrStyleButton"
          }
          onClick={() =>
            setPayment(prev => ({
                ...prev,
                qr: {
                    ...prev.qr,
                    style: "classic",
                },
            }))
          }
        >
          Classic
        </button>

        <button
          className={
            payment.qr.style === "heart"
              ? "qrStyleButton active"
              : "qrStyleButton"
          }
          onClick={() =>
            setPayment(prev => ({
                ...prev,
                qr: {
                    ...prev.qr,
                    style: "heart",
                },
            }))
          }
        >
          ❤️ Heart (+Rp4.000)
        </button>

      </div>

      <div className="qrColorGrid">

        {colors.map((color) => (

          <button
            key={color}
            className="colorCircle"
            style={{ background: color }}
            onClick={() =>
              setPayment(prev => ({
                  ...prev,
                  qr: {
                      ...prev.qr,
                      color,
                  },
              }))
            }
          />

        ))}

      </div>

      <QRPreview />

    </div>

  );

}