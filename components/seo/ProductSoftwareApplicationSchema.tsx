import React from "react";
import { ZOVETO_ORGANIZATION_DESCRIPTION } from "@/lib/brand-entity";
import { buildPublicPricingOffers } from "@/lib/pricing-offer-schema";
import { siteUrl } from "@/lib/site";

/** SoftwareApplication JSON-LD for the homepage and product marketing page. */
export function ProductSoftwareApplicationSchema() {
  const base = siteUrl();
  const schema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Zoveto",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    description: ZOVETO_ORGANIZATION_DESCRIPTION,
    url: `${base}/product`,
    publisher: { "@id": `${base}/#organization` },
    image: `${base}/og/zoveto-og-1200x630.png`,
    areaServed: {
      "@type": "Country",
      name: "India",
    },
    audience: {
      "@type": "BusinessAudience",
      audienceType: "Indian SMBs, manufacturers, traders, distributors, exporters",
    },
    featureList: [
      "WMS",
      "inventory",
      "procurement",
      "finance/GST",
      "CRM",
      "HR",
      "MRO",
      "export workflows",
      "analytics",
    ],
    offers: buildPublicPricingOffers(`${base}/pricing`),
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}
