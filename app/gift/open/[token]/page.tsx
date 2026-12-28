
"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

import OpeningFlow from "@/app/gift/opening/components/OpeningFlow";
import { templateRegistry } from "../../templateRegistry";

import type { GiftData } from "@/app/gift/context/GiftEditorContext";

type GiftResponse = {
  gift: {
    template_id: string;
    gift_data: GiftData;
    expires_at: string | null;
    opened: boolean;
  };
};

export default function GiftOpenPage() {
  const params = useParams<{ token: string }>();
  const token = params.token;

  const [loading, setLoading] = useState(true);
  const [gift, setGift] = useState<GiftData | null>(null);
  const [expiresAt, setExpiresAt] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    let active = true;

    async function loadGift() {
      try {
        setLoading(true);

        const response = await fetch(
          `/api/gift/${encodeURIComponent(token)}`,
          { cache: "no-store" }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.error || "Unable to load gift."
          );
        }

        const result = data as GiftResponse;

        if (!active) return;

        const giftData = {
          ...result.gift.gift_data,
          template:
            result.gift.gift_data.template ||
            result.gift.template_id,
        };

        setGift(giftData);
        setExpiresAt(result.gift.expires_at);
      } catch (err) {
        if (!active) return;

        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong."
        );
      } finally {
        if (active) setLoading(false);
      }
    }

    if (token) {
      loadGift();
    }

    return () => {
      active = false;
    };
  }, [token]);

  if (loading) {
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

  if (error || !gift) {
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
          <h1>Gift Not Available</h1>
          <p>{error || "Gift not found."}</p>
        </div>
      </main>
    );
  }

  if (
    expiresAt &&
    Date.now() >= new Date(expiresAt).getTime()
  ) {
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
          <h1>This Gift Has Expired</h1>
          <p>The access period for this gift has ended.</p>
        </div>
      </main>
    );
  }

  const Template =
    templateRegistry[
      gift.template as keyof typeof templateRegistry
    ];

  if (!Template) {
    return <h1>Template not found.</h1>;
  }

  if (opened) {
    return <Template gift={gift} />;
  }

  return (
    <OpeningFlow
        gift={gift}
        onComplete={async () => {
            try {
            const response = await fetch(
                `/api/gift/${encodeURIComponent(token)}`,
                {
                method: "PATCH",
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                data.error || "Failed to update gift status."
                );
            }

            setOpened(true);
            } catch (error) {
            console.error("Failed to mark gift as opened:", error);

            alert(
                "Your gift is ready, but its opening status could not be saved. Please try again."
            );
            }
        }}
        />
  );
}
