
import { NextResponse } from "next/server";
import { sendPetalBloomEmail } from "@/lib/sendPetalBloomEmail";

export const dynamic = "force-dynamic";

export async function POST() {
  // Endpoint ini hanya boleh digunakan di komputer lokal.
  if (process.env.NODE_ENV !== "development") {
    return NextResponse.json(
      { error: "Email test is only available locally." },
      { status: 403 }
    );
  }

  try {
    const senderEmail = process.env.GMAIL_SENDER_EMAIL;

    if (!senderEmail) {
      throw new Error("GMAIL_SENDER_EMAIL is not configured.");
    }

    const result = await sendPetalBloomEmail({
      to: senderEmail,
      receiverName: "PetalBloom Test",
      giftLink: "https://petalbloom.vercel.app",
      qrStyle: "classic",
      qrColor: "#EC6F9D",
    });

    return NextResponse.json(result);
  } catch (error) {
    console.error("Gmail test route error:", error);

    return NextResponse.json(
      { error: "Email test failed. Check the local terminal." },
      { status: 500 }
    );
  }
}
