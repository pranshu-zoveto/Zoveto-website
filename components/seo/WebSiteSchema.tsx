import { canonicalUrl, siteUrl } from "@/lib/site";

export function WebSiteSchema() {
  const base = siteUrl();
  const payload = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${base}/#website`,
    name: "Zoveto",
    // Company name people also search ("zoveto technologies": ~117 impressions, avg position 8.7, Sep-Dec 2026).
    alternateName: ["Zoveto Technologies", "zoveto.com"],
    url: canonicalUrl("/"),
    inLanguage: "en-IN",
    publisher: { "@id": `${base}/#organization` },
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(payload) }} />;
}
