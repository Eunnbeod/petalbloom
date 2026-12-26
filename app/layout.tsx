import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import { Great_Vibes, Cormorant_Garamond } from "next/font/google";
import { GiftEditorProvider } from "@/app/gift/context/GiftEditorContext";
import { GiftProvider } from "@/context/GiftContext";

export const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-script",
});

export const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-serif",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "PetalBloom",
  description:
    "Create beautiful digital bouquets filled with flowers, memories, and heartfelt messages.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <GiftProvider>
          <GiftEditorProvider>

            {children}

          </GiftEditorProvider>
        </GiftProvider>
      </body>
    </html>
  );
}
