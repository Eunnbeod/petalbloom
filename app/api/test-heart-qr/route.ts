
import { NextResponse } from "next/server";
import { generateHeartQR } from "@/lib/heartQrRenderer";

export async function GET() {
  try {
    const svg = await generateHeartQR({
      value: "https://petalbloom.vercel.app/demo",
      color: "#EC6F9D",
      background: "#FFFFFF",
      moduleSize: 10,
    });

    return new NextResponse(svg, {
      headers: {
        "Content-Type": "image/svg+xml",
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error("Heart QR test error:", error);

    return NextResponse.json(
      { error: "Failed to generate Heart QR" },
      { status: 500 }
    );
  }
}
