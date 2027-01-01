import React from "react";
import { Metadata } from "next";
import { BreadcrumbSchema } from "@/components/seo/BreadcrumbSchema";
import { canonicalUrl } from "@/lib/site";
import TeamPageClient from "./TeamPageClient";

export const metadata: Metadata = {
  title: "Zoveto Team: Pranshu Gupta & Mehta Gourvansh Raina",
  description:
    "Meet the operators building Zoveto: a company OS for inventory, sales, finance, and people workflows, shipped close to the floor.",
  alternates: { canonical: canonicalUrl("/team") },
  openGraph: {
    title: "Leadership team | Zoveto",
    description:
      "Founders and product leadership behind Zoveto, the operating system for businesses that have outgrown spreadsheets and chat.",
    url: canonicalUrl("/team"),
    images: [{ url: "/og/zoveto-og-1200x630.png", width: 1200, height: 630, alt: "Zoveto: one operating system for distributors and manufacturers" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Leadership team | Zoveto",
    description: "Who is building Zoveto and why the product stays close to real operations.",
    images: [{ url: "/og/zoveto-og-1200x630.png", width: 1200, height: 630, alt: "Zoveto: one operating system for distributors and manufacturers" }],
  },
};

export default function TeamPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Team", path: "/team" },
        ]}
      />
      <TeamPageClient />
    </>
  );
}
