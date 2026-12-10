import React from "react";
import { ZOVETO_ORGANIZATION_DESCRIPTION } from "@/lib/brand-entity";
import { LEAD_STAFF_INBOX } from "@/lib/lead-intake-mail";
import { VERIFIED_SAME_AS } from "@/lib/social";
import { siteUrl } from "@/lib/site";
import { WHATSAPP_FLOAT_PHONE } from "@/lib/whatsapp-float";

/** Organization JSON-LD - use on the homepage (or wherever brand entity should be declared). */
export function OrganizationSchema() {
  const base = siteUrl();
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${base}/#organization`,
    name: "Zoveto",
    legalName: "Zoveto Technologies",
    alternateName: "Zoveto Technologies",
    url: base,
    logo: {
      "@type": "ImageObject",
      // 512x512 PNG raster of the brand icon (declared size matches the file).
      url: `${base}/brand/logo-icon-512.png`,
      width: 512,
      height: 512,
    },
    sameAs: [...VERIFIED_SAME_AS],
    description: ZOVETO_ORGANIZATION_DESCRIPTION,
    areaServed: {
      "@type": "Country",
      name: "India",
    },
    knowsAbout: [
      "Company Operating System",
      "ERP software",
      "warehouse management system",
      "inventory management software",
      "procurement software",
      "CRM software",
      "GST billing software",
      "HRMS",
      "MRO",
      "export workflows",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      telephone: `+${WHATSAPP_FLOAT_PHONE}`,
      email: LEAD_STAFF_INBOX,
      // Hindi removed until the founder confirms it as a public support language.
      availableLanguage: ["English"],
      areaServed: "IN",
    },
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}
