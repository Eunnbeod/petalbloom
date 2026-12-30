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


export const metadata: Metadata = {
  metadataBase: new URL("https://www.petalbloom.biz.id"),

  title: {
    default: "PetalBloom — Send a Bouquet Made of Memories",
    template: "%s | PetalBloom",
  },

  description:
    "Create a beautiful personalized digital bouquet with flowers, heartfelt messages, memories, and interactive surprises. A unique digital gift for birthdays, anniversaries, graduations, and special moments.",

  applicationName: "PetalBloom",

  keywords: [
    "digital bouquet",
    "digital flowers",
    "personalized digital gift",
    "virtual bouquet",
    "online flower gift",
    "interactive digital gift",
    "birthday digital gift",
    "anniversary gift",
    "graduation gift",
    "romantic digital gift",
    "PetalBloom",
  ],

  authors: [{ name: "PetalBloom" }],
  creator: "PetalBloom",
  publisher: "PetalBloom",

  alternates: {
    canonical: "/",
  },

openGraph: {
  type: "website",
  locale: "en_US",
  url: "https://www.petalbloom.biz.id",
  siteName: "PetalBloom",
  title: "PetalBloom — Send a Bouquet Made of Memories",
  description:
    "Turn your feelings into a beautiful interactive digital bouquet. Create a personalized gift filled with flowers, memories, and heartfelt messages.",
  images: [
    {
      url: "/logo/logo.png",
      width: 1200,
      height: 630,
      alt: "PetalBloom Logo",
    },
  ],
},

twitter: {
  card: "summary_large_image",
  title: "PetalBloom — Send a Bouquet Made of Memories",
  description:
    "Create a personalized digital bouquet filled with flowers, memories, and heartfelt messages.",
  images: ["/logo/logo.png"],
},
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://www.petalbloom.biz.id/#organization",
      name: "PetalBloom",
      url: "https://www.petalbloom.biz.id",
      logo: "https://www.petalbloom.biz.id/logo/logo.png",
      email: "petalbloomdaily@gmail.com",
    },
    {
      "@type": "WebSite",
      "@id": "https://www.petalbloom.biz.id/#website",
      name: "PetalBloom",
      url: "https://www.petalbloom.biz.id",
      publisher: {
        "@id": "https://www.petalbloom.biz.id/#organization",
      },
      inLanguage: "en",
    },
  ],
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />

        <GiftProvider>
          <GiftEditorProvider>
            {children}
          </GiftEditorProvider>
        </GiftProvider>
      </body>
    </html>
  );
}