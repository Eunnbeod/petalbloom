import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Read PetalBloom's Privacy Policy to understand how your personal information is collected, used, and protected when creating digital gifts.",
  alternates: {
    canonical: "/privacy",
  },
  openGraph: {
    title: "Privacy Policy | PetalBloom",
    description:
      "Learn how PetalBloom collects, uses, and protects your personal information.",
    url: "https://www.petalbloom.biz.id/privacy",
  },
};

export default function PrivacyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}