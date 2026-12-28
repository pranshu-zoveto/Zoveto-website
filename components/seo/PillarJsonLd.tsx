import { canonicalUrl, siteUrl } from "@/lib/site";
import type { PillarFaq } from "@/lib/pillar-pages";

type SoftwareSpec = {
  description: string;
  audienceType: string;
  featureList: readonly string[];
};

type Props = {
  path: string;
  name: string;
  description: string;
  imageAlt: string;
  breadcrumbName: string;
  software: SoftwareSpec;
  faqs: readonly PillarFaq[];
};

/** WebPage, SoftwareApplication (no offers), BreadcrumbList and FAQPage for a COS pillar page. */
export function PillarJsonLd({ path, name, description, imageAlt, breadcrumbName, software, faqs }: Props) {
  const url = canonicalUrl(path);
  const origin = siteUrl();
  const imageUrl = `${origin}/og/zoveto-og-1200x630.png`;

  const webpage = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: "en-IN",
    isPartOf: { "@id": `${origin}/#website` },
    about: { "@id": `${url}#software` },
    breadcrumb: { "@id": `${url}#breadcrumb` },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: imageUrl,
      width: 1200,
      height: 630,
      name: imageAlt,
    },
  };

  const app = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${url}#software`,
    name: "Zoveto",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url,
    description: software.description,
    publisher: { "@id": `${origin}/#organization` },
    image: imageUrl,
    areaServed: { "@type": "Country", name: "India" },
    audience: { "@type": "BusinessAudience", audienceType: software.audienceType },
    featureList: [...software.featureList],
  };

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${origin}/` },
      { "@type": "ListItem", position: 2, name: breadcrumbName, item: url },
    ],
  };

  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    url,
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webpage) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(app) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
    </>
  );
}
