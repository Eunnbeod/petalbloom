import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Digital Bouquet Templates",
  description:
    "Explore beautiful digital bouquet templates from PetalBloom. Choose a personalized interactive gift for birthdays, anniversaries, graduations, and special moments.",
  alternates: {
    canonical: "/templates",
  },
  openGraph: {
    title: "Digital Bouquet Templates | PetalBloom",
    description:
      "Discover personalized digital bouquets and interactive gift experiences.",
    url: "https://www.petalbloom.biz.id/templates",
  },
};

export default function TemplatesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}