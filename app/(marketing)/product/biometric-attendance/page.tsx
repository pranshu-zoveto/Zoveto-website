import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SeoLandingLayout } from "@/components/seo/SeoLandingLayout";
import { getSeoLandingByPath } from "@/lib/seo-landings";
import { canonicalUrl } from "@/lib/site";

const PATH = "/product/biometric-attendance";
const landing = getSeoLandingByPath(PATH);
if (!landing) throw new Error(`Missing SEO landing: ${PATH}`);

const OG_ALT = "Zoveto biometric attendance: punches, company rules and payroll on one record";

export const metadata: Metadata = {
  title: landing.metaTitle,
  description: landing.metaDescription,
  keywords: [
    "biometric attendance software",
    "biometric attendance with payroll",
    "attendance management system India",
    "eSSL attendance software",
    "overtime and late mark rules",
    "Zoveto",
  ],
  alternates: { canonical: canonicalUrl(PATH) },
  openGraph: {
    type: "website",
    title: landing.metaTitle,
    description: landing.metaDescription,
    url: canonicalUrl(PATH),
    images: [{ url: "/og/zoveto-og-1200x630.png", width: 1200, height: 630, alt: OG_ALT }],
  },
  twitter: {
    card: "summary_large_image",
    title: landing.metaTitle,
    description: landing.metaDescription,
    images: [{ url: "/og/zoveto-og-1200x630.png", width: 1200, height: 630, alt: OG_ALT }],
  },
};

export default function BiometricAttendancePage() {
  const L = getSeoLandingByPath(PATH);
  if (!L) notFound();
  return <SeoLandingLayout landing={L} />;
}
