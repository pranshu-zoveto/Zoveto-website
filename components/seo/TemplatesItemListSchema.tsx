import { EXCEL_TEMPLATES } from "@/lib/excel-templates";
import { canonicalUrl } from "@/lib/site";

/** ItemList of free Excel DigitalDocument downloads. No prices, ratings, or reviews. */
export function TemplatesItemListSchema() {
  const payload = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Free Excel Templates for Indian Distributors",
    numberOfItems: EXCEL_TEMPLATES.length,
    itemListElement: EXCEL_TEMPLATES.map((template, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "DigitalDocument",
        name: template.title,
        description: template.summary,
        url: canonicalUrl(template.href),
        encodingFormat: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        isAccessibleForFree: true,
      },
    })),
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(payload) }} />;
}
