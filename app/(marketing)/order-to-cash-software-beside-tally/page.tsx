import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SeoLandingLayout } from "@/components/seo/SeoLandingLayout";
import { getSeoLandingByPath } from "@/lib/seo-landings";
import { canonicalUrl } from "@/lib/site";

const PATH = "/order-to-cash-software-beside-tally";
const landing = getSeoLandingByPath(PATH);
if (!landing) throw new Error(`Missing SEO landing: ${PATH}`);

export const metadata: Metadata = {
  title: landing.metaTitle,
  description: landing.metaDescription,
  alternates: { canonical: canonicalUrl(PATH) },
  robots: { index: true, follow: true },
  openGraph: {
    title: landing.metaTitle,
    description: landing.metaDescription,
    url: canonicalUrl(PATH),
    images: [{ url: "/og/zoveto-og-1200x630.png", width: 1200, height: 630, alt: "Zoveto: one operating system for distributors and manufacturers" }],
  },
};

export default function OrderToCashSoftwareBesideTallyPage() {
  const L = getSeoLandingByPath(PATH);
  if (!L) notFound();
  return <SeoLandingLayout landing={L} />;
}
