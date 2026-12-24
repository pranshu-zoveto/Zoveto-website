import React from "react";
import { Metadata } from "next";
import { CommandCenterClient } from "./CommandCenterClient";
import { BreadcrumbSchema } from "@/components/seo/BreadcrumbSchema";
import { FAQPageSchema } from "@/components/seo/FAQPageSchema";
import { COMMAND_CENTER_FAQS } from "@/lib/command-center-page";
import { canonicalUrl } from "@/lib/site";

const PATH = "/command-center";

export const metadata: Metadata = {
  title: "Owner Command Center: Business Dashboard | Zoveto",
  description:
    "Owner dashboard for Indian distributors and manufacturers: stuck orders, stock risk, receivables and cash from posted records, on web and WhatsApp.",
  alternates: { canonical: canonicalUrl(PATH) },
  openGraph: {
    title: "Owner Command Center | Zoveto",
    description:
      "Stuck orders, stock risk, receivables and cash risk ranked into today's queue, on the web and on WhatsApp.",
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
      <FAQPageSchema faqs={COMMAND_CENTER_FAQS} url={canonicalUrl(PATH)} />
      <div className="container relative z-10 mx-auto max-w-content px-4 sm:px-6">
        <CommandCenterClient />
      </div>
    </main>
  );
}
