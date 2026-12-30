import React from "react";
import { Metadata } from "next";
import { BreadcrumbSchema } from "@/components/seo/BreadcrumbSchema";
import { canonicalUrl } from "@/lib/site";
import AboutNarrativeClient from "./AboutNarrativeClient";

export const metadata: Metadata = {
  title: "About Zoveto Technologies LLP, Faridabad | Company Operating System",
  description:
    "About Zoveto Technologies LLP in Faridabad: the team behind Zoveto, a Company Operating System for growing manufacturers, distributors and traders.",
  alternates: { canonical: canonicalUrl("/about") },
  openGraph: {
    title: "About Zoveto | Company OS built from shop-floor operating pain",
    description:
      "Why Zoveto exists: fewer blind spots, cleaner records, and operating control for teams that run real inventory, sales, finance, and people workflows.",
    url: canonicalUrl("/about"),
    images: [{ url: "/og/zoveto-og-1200x630.png", width: 1200, height: 630, alt: "Zoveto: one operating system for distributors and manufacturers" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Zoveto | Company OS built from shop-floor operating pain",
    description: "The story behind Zoveto: replacing chat-and-sheet operations with one accountable company OS.",
    images: [{ url: "/og/zoveto-og-1200x630.png", width: 1200, height: 630, alt: "Zoveto: one operating system for distributors and manufacturers" }],
  },
};

export default function AboutPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ]}
      />
      <AboutNarrativeClient />
    </>
  );
}
