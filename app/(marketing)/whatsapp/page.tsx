import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SeoLandingLayout } from "@/components/seo/SeoLandingLayout";
import { ZoviHero } from "@/components/sections/zovi/ZoviHero";
import { getSeoLandingByPath } from "@/lib/seo-landings";
import { canonicalUrl } from "@/lib/site";

const PATH = "/whatsapp";
const landing = getSeoLandingByPath(PATH);
if (!landing) throw new Error(`Missing SEO landing: ${PATH}`);

export const metadata: Metadata = {
  title: landing.metaTitle,
  description: landing.metaDescription,
  keywords: [
    "AI business assistant on WhatsApp",
    "WhatsApp AI assistant for business",
    "WhatsApp ERP",
    "assign tasks on WhatsApp",
    "WhatsApp task management",
    "AI agent for business owners",
    "business reports on WhatsApp",
    "Zovi",
    "Zoveto",
  ],
  alternates: { canonical: canonicalUrl(PATH) },
  openGraph: {
    type: "website",
    title: landing.metaTitle,
    description: landing.metaDescription,
    url: canonicalUrl(PATH),
    images: [{ url: "/og/zoveto-og-1200x630.png", width: 1200, height: 630, alt: "Zovi: AI business assistant on WhatsApp, by Zoveto" }],
  },
  twitter: {
    card: "summary_large_image",
    title: landing.metaTitle,
    description: landing.metaDescription,
    images: [{ url: "/og/zoveto-og-1200x630.png", width: 1200, height: 630, alt: "Zovi: AI business assistant on WhatsApp, by Zoveto" }],
  },
};

export default function WhatsAppCommandCentrePage() {
  const L = getSeoLandingByPath(PATH);
  if (!L) notFound();
  return <SeoLandingLayout landing={L} hero={<ZoviHero landing={L} />} />;
}
