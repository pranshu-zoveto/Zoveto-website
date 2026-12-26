import React from "react";
import { ZOVETO_ORGANIZATION_DESCRIPTION } from "@/lib/brand-entity";
import { LEAD_STAFF_INBOX } from "@/lib/lead-intake-mail";
import {
  LEGAL_ENTITY_COUNTRY,
  LEGAL_ENTITY_FOUNDING_DATE,
  LEGAL_ENTITY_LLPIN,
  LEGAL_ENTITY_LOCALITY,
  LEGAL_ENTITY_NAME,
  LEGAL_ENTITY_POSTAL_CODE,
  LEGAL_ENTITY_REGION,
  LEGAL_ENTITY_STREET,
} from "@/lib/legal-entity";
import { VERIFIED_SAME_AS } from "@/lib/social";
import { canonicalUrl, siteUrl } from "@/lib/site";
import { WHATSAPP_FLOAT_PHONE } from "@/lib/whatsapp-float";

/** Organization JSON-LD - use on the homepage (or wherever brand entity should be declared). */
export function OrganizationSchema() {
  const base = siteUrl();
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${base}/#organization`,
    name: "Zoveto",
    legalName: LEGAL_ENTITY_NAME,
    alternateName: "Zoveto Technologies",
    url: canonicalUrl("/"),
    logo: {
      "@type": "ImageObject",
      // 512x512 PNG raster of the brand icon (declared size matches the file).
      url: `${base}/brand/logo-icon-512.png`,
      width: 512,
      height: 512,
    },
    sameAs: [...VERIFIED_SAME_AS],
    description: ZOVETO_ORGANIZATION_DESCRIPTION,
    foundingDate: LEGAL_ENTITY_FOUNDING_DATE,
    identifier: {
      "@type": "PropertyValue",
      name: "LLPIN",
      value: LEGAL_ENTITY_LLPIN,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: LEGAL_ENTITY_STREET,
      addressLocality: LEGAL_ENTITY_LOCALITY,
      addressRegion: LEGAL_ENTITY_REGION,
      postalCode: LEGAL_ENTITY_POSTAL_CODE,
      addressCountry: LEGAL_ENTITY_COUNTRY,
    },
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
