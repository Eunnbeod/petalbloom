import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Read PetalBloom's Terms of Service, including the conditions for using digital gifts, purchases, expiration dates, and refund policies.",
  alternates: {
    canonical: "/terms",
  },
  openGraph: {
    title: "Terms of Service | PetalBloom",
    description:
      "Review the terms and conditions for using PetalBloom's digital gift services.",
    url: "https://www.petalbloom.biz.id/terms",
  },
};

export default function TermsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}