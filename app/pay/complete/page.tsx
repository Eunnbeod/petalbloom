
"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { QRCodeSVG } from "qrcode.react";
import HeartQRCode from "../components/HeartQRCode";

function CompleteContent() {
  const params = useSearchParams();
  const orderId = params.get("orderId");

  const [status, setStatus] = useState("checking");
  const [receiverName, setReceiverName] = useState("");
  const [giftLink, setGiftLink] = useState("");
  const [qrStyle, setQrStyle] = useState<"classic" | "heart">("classic");
  const [qrColor, setQrColor] = useState("#EC6F9D");

  useEffect(() => {
    if (!orderId) {
      setStatus("invalid");
      return;
    }

    let active = true;

    async function checkOrder() {
        if (!orderId) return;
      try {
        const response = await fetch(
          `/api/premium/order-status?orderId=${encodeURIComponent(orderId)}`,
          { cache: "no-store" }
        );

        const data = await response.json();

        if (!active) return;

        if (!response.ok) {
          setStatus("error");
          return;
        }

        if (data.ready && data.giftLink) {
          setReceiverName(data.receiverName || "Someone special");
          setGiftLink(data.giftLink);
          setQrStyle(data.qrStyle === "heart" ? "heart" : "classic");
          setQrColor(data.qrColor || "#EC6F9D");
          setStatus("ready");
          return;
        }

        if (
          data.status === "cancelled" ||
          data.status === "expired"
        ) {
          setStatus(data.status);
          return;
        }

        setStatus("waiting");
      } catch {
        if (active) setStatus("error");
      }
    }

    checkOrder();

    const interval = setInterval(() => {
      checkOrder();
    }, 3000);

    return () => {
      active = false;
      clearInterval(interval);
    };
  }, [orderId]);

    function downloadQRCode() {
    const svg = document.querySelector(
        ".completeQrCard svg"
    ) as SVGSVGElement | null;

    if (!svg) {
        alert("QR Code belum siap.");
        return;
    }

    const serializer = new XMLSerializer();
    const svgData = serializer.serializeToString(svg);

    const blob = new Blob(
        [svgData],
        { type: "image/svg+xml;charset=utf-8" }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = `PetalBloom-QR-${qrStyle}.svg`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
    }

  function sendViaWhatsApp() {
    const message =
      `Hi! I made a special digital gift for you, ${receiverName} 💐\n\n` +
      `Open your gift here:\n${giftLink}\n\n` +
      `With love, from PetalBloom 🌷`;

    const whatsappUrl =
      `https://wa.me/?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
        background: "#fff7fa",
        textAlign: "center",
      }}
    >
      <div
        style={{
          maxWidth: "480px",
          width: "100%",
          padding: "36px 24px",
          background: "white",
          borderRadius: "20px",
          boxShadow: "0 8px 30px rgba(0,0,0,0.05)",
        }}
      >
        <div style={{ fontSize: "48px", marginBottom: "16px" }}>
          {status === "ready" ? "💐" : "🌷"}
        </div>

        {status === "checking" || status === "waiting" ? (
          <>
            <h1>Preparing Your Gift</h1>
            <p>
              We are confirming your payment and preparing
              your digital bouquet. Please wait a moment.
            </p>
            <p style={{ color: "#b76e8b" }}>
              Checking payment status...
            </p>
          </>
        ) : status === "ready" ? (
          <>
            <h1>Your Gift Is Ready!</h1>
            <p>
              Your payment was successful and your digital
              gift is ready to be shared.
            </p>

            <div
                className="completeQrCard"
                style={{
                    margin: "24px auto",
                    padding: "20px",
                    background: "#fff7fa",
                    borderRadius: "16px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "12px",
                }}
            >
                <h3 style={{ margin: 0, color: "#9d5875" }}>
                    Your Gift QR Code
                </h3>

                {qrStyle === "heart" ? (
                    <HeartQRCode value={giftLink} color={qrColor} />
                ) : (
                    <QRCodeSVG
                    value={giftLink}
                    size={220}
                    fgColor={qrColor}
                    bgColor="#ffffff"
                    level="H"
                    includeMargin={true}
                    />
                )}

                <p style={{ margin: 0, color: "#9d5875" }}>
                    {qrStyle === "heart" ? "Heart QR Code" : "Classic QR Code"}
                </p>

                <button
                    onClick={downloadQRCode}
                    style={{
                        padding: "12px 24px",
                        border: "none",
                        borderRadius: "10px",
                        background: "#EC6F9D",
                        color: "white",
                        fontSize: "14px",
                        fontWeight: "600",
                        cursor: "pointer",
                    }}
                >
                    Download QR Code
                </button>
            </div>
            <button
              onClick={sendViaWhatsApp}
              style={{
                width: "100%",
                padding: "15px",
                marginTop: "20px",
                border: "none",
                borderRadius: "12px",
                background: "#25D366",
                color: "white",
                fontSize: "16px",
                fontWeight: "600",
                cursor: "pointer",
              }}
            >
              Send Gift via WhatsApp
            </button>

            <p style={{ marginTop: "16px" }}>
              <a href={giftLink} target="_blank" rel="noreferrer">
                Preview your gift
              </a>
            </p>
          </>
        ) : status === "cancelled" || status === "expired" ? (
          <>
            <h1>Payment Not Completed</h1>
            <p>
              This payment was {status}. Please check your
              order or contact PetalBloom support.
            </p>
          </>
        ) : (
          <>
            <h1>Unable to Confirm Payment</h1>
            <p>
              We could not check your payment right now.
              Please refresh this page in a moment.
            </p>
            <button onClick={() => window.location.reload()}>
              Refresh Page
            </button>
          </>
        )}
      </div>
    </main>
  );
}

export default function CompletePage() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <CompleteContent />
    </Suspense>
  );
}
