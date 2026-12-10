import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SeoLandingLayout } from "@/components/seo/SeoLandingLayout";
import { PpicHero } from "@/components/sections/ppic/PpicHero";
import { getSeoLandingByPath } from "@/lib/seo-landings";
import { canonicalUrl } from "@/lib/site";

const PATH = "/ppic-software";
const landing = getSeoLandingByPath(PATH);
if (!landing) throw new Error(`Missing SEO landing: ${PATH}`);

export const metadata: Metadata = {
  title: landing.metaTitle,
  description: landing.metaDescription,
  keywords: [
    "PPIC software",
    "production planning and inventory control software",
    "production planning software for manufacturers",
    "cosmetics manufacturing software",
    "FMCG production planning",
    "third-party manufacturing software",
    "batch tracking software",
    "order tracking for manufacturers",
    "Zoveto",
  ],
  alternates: { canonical: canonicalUrl(PATH) },
  openGraph: {
    type: "website",
    title: landing.metaTitle,
    description: landing.metaDescription,
    url: canonicalUrl(PATH),
    images: [{ url: "/og/zoveto-og-1200x630.png", width: 1200, height: 630, alt: "Zoveto PPIC: production planning and inventory control for manufacturers" }],
  },
  twitter: {
    card: "summary_large_image",
    title: landing.metaTitle,
    description: landing.metaDescription,
    images: [{ url: "/og/zoveto-og-1200x630.png", width: 1200, height: 630, alt: "Zoveto PPIC: production planning and inventory control for manufacturers" }],
  },
};

export default function PpicSoftwarePage() {
  const L = getSeoLandingByPath(PATH);
  if (!L) notFound();
  return <SeoLandingLayout landing={L} hero={<PpicHero landing={L} />} />;
}
