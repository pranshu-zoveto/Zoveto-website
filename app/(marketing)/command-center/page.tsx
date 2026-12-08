import React from "react";
import { Metadata } from "next";
import { CommandCenterClient } from "./CommandCenterClient";
import { BreadcrumbSchema } from "@/components/seo/BreadcrumbSchema";
import { canonicalUrl } from "@/lib/site";

const PATH = "/command-center";

export const metadata: Metadata = {
  title: "Command Center for owners: web and WhatsApp | Zoveto",
  description:
    "Zoveto Command Center is the attention queue over sales, warehouse, and finance. See approvals, cash risk, and governed next actions without hunting across modules.",
  alternates: { canonical: canonicalUrl(PATH) },
  openGraph: {
    title: "Command Center | Zoveto",
    description:
      "The Owner overview: connected surfaces, ops desk priorities, role views, and a client ROI board from executed work.",
    url: canonicalUrl(PATH),
    images: [{ url: "/og/zoveto-og-1200x630.png", width: 1200, height: 630, alt: "Zoveto: one operating system for distributors and manufacturers" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Command Center | Zoveto",
    description:
      "One attention queue across sales, warehouse, and finance. Not a CRM dashboard and not a chat.",
    images: [{ url: "/og/zoveto-og-1200x630.png", width: 1200, height: 630, alt: "Zoveto: one operating system for distributors and manufacturers" }],
  },
};

export default function CommandCenterPage() {
  return (
    <main className="relative overflow-hidden bg-background pt-24 md:pt-44">
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Command Center", path: PATH },
        ]}
      />
      <div className="container relative z-10 mx-auto max-w-content px-4 sm:px-6">
        <CommandCenterClient />
      </div>
    </main>
  );
}
