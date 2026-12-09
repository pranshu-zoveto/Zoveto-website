import React from "react";
import { Metadata } from "next";
import { OperationalProofClient } from "./OperationalProofClient";
import { BreadcrumbSchema } from "@/components/seo/BreadcrumbSchema";
import { canonicalUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Operating Patterns: Excel, Tally & Orders | Zoveto",
  description:
    "How Indian SMEs move from Excel, Tally and WhatsApp to one operating record: inventory chaos, manual orders and disconnected books, step by step.",
  alternates: { canonical: canonicalUrl("/operational-proof") },
  openGraph: {
    title: "Operating Patterns | Zoveto",
    description:
      "Operational patterns from real teams: before/after workflow redesign across inventory, orders, and finance.",
    url: canonicalUrl("/operational-proof"),
    images: [{ url: "/og/zoveto-og-1200x630.png", width: 1200, height: 630, alt: "Zoveto: one operating system for distributors and manufacturers" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Operating Patterns | Zoveto",
    description: "Real operational patterns and outcomes, not fictional case studies.",
    images: [{ url: "/og/zoveto-og-1200x630.png", width: 1200, height: 630, alt: "Zoveto: one operating system for distributors and manufacturers" }],
  },
};

export default function OperationalProofHubPage() {
  return (
    <main className="relative overflow-hidden bg-background pt-24 md:pt-44">
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Operating Patterns", path: "/operational-proof" },
        ]}
      />
      <div className="container relative z-10 mx-auto max-w-content px-4 sm:px-6">
        <OperationalProofClient />
      </div>
    </main>
  );
}
