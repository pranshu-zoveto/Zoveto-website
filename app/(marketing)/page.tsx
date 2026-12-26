import { Metadata } from "next";
import dynamic from "next/dynamic";
import { canonicalUrl } from "@/lib/site";
import { bandIndexForSection } from "@/lib/marketing-bands";
import { BreadcrumbSchema } from "@/components/seo/BreadcrumbSchema";
import { OrganizationSchema } from "@/components/seo/OrganizationSchema";
import { ProductSoftwareApplicationSchema } from "@/components/seo/ProductSoftwareApplicationSchema";
import { WebSiteSchema } from "@/components/seo/WebSiteSchema";
import { FluidMarketingSection, MarketingHeroFeather } from "@/components/layout/FluidMarketingSection";
import { HomeProductHero } from "@/components/sections/home/HomeProductHero";
import { HomeSystem } from "@/components/sections/home/HomeSystem";
import { HomePricing } from "@/components/sections/home/HomePricing";
import { HomeOwnersAndIndustries } from "@/components/sections/home/HomeOwnersAndIndustries";

const ProductTourInteractive = dynamic(() => import("@/components/sections/home/ProductTourInteractive"), {
  loading: () => <div className="aspect-[16/10] w-full sm:aspect-[1920/894]" aria-hidden />,
});
const ProblemSection = dynamic(() => import("@/components/sections/ProblemSection"));
const LandingFAQSection = dynamic(() => import("@/components/sections/LandingFAQSection"));
const FinalCTASection = dynamic(() => import("@/components/sections/FinalCTASection"));

export const metadata: Metadata = {
  title: "Zoveto: ERP for Distributors & Manufacturers in India",
  description:
    "One operating system for Indian distributors, traders and manufacturers: inventory, warehouse, sales, GST billing, finance and HR. 15-day free trial.",
  keywords: [
    "business operating system",
    "ZOVETO ERP",
    "integrated ERP CRM",
    "AI operations layer",
    "warehouse finance platform",
    "distribution operating system",
    "manufacturer ERP",
  ],
  // Next metadata drops the homepage trailing slash when trailingSlash is false.
  // The exact sitemap form is emitted as raw tags in the page body below.
  alternates: { canonical: null },
  openGraph: {
    type: "website",
    title: "One system. Entire company. | Zoveto",
    description:
      "Zoveto gives inventory, sales, warehouse, finance, and HR one operating record, so teams stop rebuilding the truth in spreadsheets.",
    url: null,
    images: [{ url: "/og/zoveto-og-1200x630.png", width: 1200, height: 630, alt: "Zoveto: one operating system for distributors and manufacturers" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "One system. Entire company. | Zoveto",
    description:
      "Inventory, sales, warehouse, finance, and HR on one operating record, without the daily export-and-chase loop.",
    images: [{ url: "/og/zoveto-og-1200x630.png", width: 1200, height: 630, alt: "Zoveto: one operating system for distributors and manufacturers" }],
  },
};

export default function Home() {
  return (
    <div className="relative bg-background selection:bg-blue-light selection:text-foreground">
      <link rel="canonical" href={canonicalUrl("/")} />
      <meta property="og:url" content={canonicalUrl("/")} />
      <OrganizationSchema />
      <WebSiteSchema />
      <ProductSoftwareApplicationSchema />
      <BreadcrumbSchema items={[{ name: "Home", path: "/" }]} />

      <FluidMarketingSection band={bandIndexForSection(0)} stackBase>
        <HomeProductHero media={{ kind: "interactive", children: <ProductTourInteractive /> }} />
      </FluidMarketingSection>
      <MarketingHeroFeather />
      <FluidMarketingSection band={bandIndexForSection(2)} stackBase>
        <ProblemSection />
      </FluidMarketingSection>
      <HomeSystem />
      <FluidMarketingSection band={bandIndexForSection(4)} overlapTop stackBase>
        <HomeOwnersAndIndustries />
      </FluidMarketingSection>
      <FluidMarketingSection band={bandIndexForSection(9)} overlapTop stackBase>
        <HomePricing />
      </FluidMarketingSection>
      <FluidMarketingSection band={bandIndexForSection(10)} overlapTop stackBase>
        <LandingFAQSection />
      </FluidMarketingSection>
      <FluidMarketingSection band={bandIndexForSection(11)} overlapTop stackBase>
        <FinalCTASection />
      </FluidMarketingSection>
    </div>
  );
}
