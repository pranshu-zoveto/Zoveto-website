/**
 * Contextual internal links (Dec 2026 SEO pass).
 *
 * Landing pages, industry pages and tools were linked almost only from the sitewide footer, which
 * Google weights lightly. Several sat in "Discovered / Crawled - currently not indexed". This module
 * gives module pages and blog posts a small, relevant "Guides" block pointing at those pages.
 *
 * Every href here must be an indexable URL in the sitemap (enforced by seo-internal-links.test.ts).
 */

export type GuideLink = { href: string; label: string };

export const GUIDE_LINKS = {
  distributors: { href: "/erp-software-distributors-india", label: "ERP software for distributors in India" },
  msmeDistributors: { href: "/blog/erp-for-msme-distributors-india", label: "ERP for MSME distributors in India" },
  orderToCash: { href: "/order-to-cash-software-india", label: "Order to cash software for distributors" },
  orderToCashGuide: { href: "/blog/order-to-cash-software-for-msme-distributors", label: "Order to cash process guide and checklist" },
  smallBusiness: { href: "/erp-software-small-business-india", label: "ERP for small businesses in India" },
  inventory: { href: "/inventory-management-software-india", label: "Inventory management software for India" },
  warehouse: { href: "/warehouse-management-system-india", label: "Warehouse management system (WMS) for India" },
  gst: { href: "/gst-billing-software-india", label: "GST billing software with e-invoice and e-way bill" },
  tallyAlt: { href: "/tally-alternative-india", label: "Tally alternatives: how to choose" },
  migrateTally: { href: "/migrate-from-tally", label: "How to migrate from Tally" },
  migrateExcel: { href: "/migrate-from-excel", label: "How to move from Excel to an ERP" },
  migrateZoho: { href: "/migrate-from-zoho", label: "Moving from Zoho to Zoveto" },
  crm: { href: "/crm-software-india", label: "B2B CRM software for Indian traders" },
  hr: { href: "/hr-payroll-software-india", label: "HR and payroll software for India" },
  ai: { href: "/ai-business-automation-india", label: "AI business automation for Indian SMBs" },
  companyOs: { href: "/company-operating-system-india", label: "What a company operating system is" },
  commandCenter: { href: "/command-center", label: "Command Center: exceptions across the business" },
  system: { href: "/system", label: "How Zoveto works end to end" },
  stockMismatch: { href: "/operational-proof/inventory-chaos", label: "Stock mismatch: causes and fixes in the godown" },
  ppic: { href: "/ppic-software", label: "PPIC software for production planning" },
  reorder: { href: "/reorder-point-calculator", label: "Free reorder point calculator" },
  indManufacturing: { href: "/industries/manufacturing", label: "Zoveto for manufacturers" },
  indDistribution: { href: "/industries/distribution", label: "Zoveto for distributors" },
  indWarehousing: { href: "/industries/warehousing", label: "Zoveto for warehousing" },
  indSpareParts: { href: "/industries/spare-parts-trading", label: "Zoveto for auto and spare parts traders" },
  indStone: { href: "/industries/stone-marble-tiles", label: "ERP for marble, granite and tile traders" },
  indCosmetics: { href: "/industries/cosmetics-fmcg", label: "Zoveto for cosmetics and FMCG makers" },
  biometric: { href: "/product/biometric-attendance", label: "Biometric attendance with payroll" },
  whatsapp: { href: "/whatsapp", label: "Zovi: run the business from WhatsApp" },
} as const satisfies Record<string, GuideLink>;

const G = GUIDE_LINKS;

/** Guides shown on /modules/[slug]. 3-5 per module, most relevant first. */
export const MODULE_GUIDES: Record<string, GuideLink[]> = {
  inventory: [G.inventory, G.reorder, G.indDistribution, G.indStone, G.migrateExcel],
  wms: [G.warehouse, G.stockMismatch, G.indWarehousing, G.inventory, G.reorder],
  crm: [G.crm, G.distributors, G.indSpareParts, G.indStone, G.ai],
  finance: [G.gst, G.tallyAlt, G.migrateTally, G.smallBusiness],
  hrms: [G.biometric, G.hr, G.smallBusiness, G.companyOs],
  helpdesk: [G.crm, G.ai, G.commandCenter],
  analytics: [G.commandCenter, G.companyOs, G.system, G.ai],
  procurement: [G.ppic, G.reorder, G.indManufacturing, G.inventory, G.smallBusiness],
  export: [G.distributors, G.indDistribution, G.gst],
  import: [G.distributors, G.indDistribution, G.inventory],
  mro: [G.indManufacturing, G.ppic, G.commandCenter],
  pos: [G.gst, G.inventory, G.indStone, G.smallBusiness],
  service: [G.inventory, G.gst, G.indManufacturing, G.commandCenter],
  marketing: [G.crm, G.whatsapp, G.ai],
};

/** Guides shown on /industries/[slug]: the software and industry pages a buyer in that industry reads next. */
export const INDUSTRY_GUIDES: Record<string, GuideLink[]> = {
  manufacturing: [G.ppic, G.inventory, G.indCosmetics, G.smallBusiness, { href: "/blog/grn-qc-hold-batch-traceability-indian-manufacturers", label: "GRN, QC hold and batch traceability" }],
  distribution: [G.distributors, G.msmeDistributors, G.gst, G.warehouse, { href: "/blog/partial-dispatch-backorder-management-distributors-india", label: "Partial dispatch and backorder management" }],
  "spare-parts-trading": [G.crm, G.inventory, G.distributors, G.stockMismatch, G.indStone],
  warehousing: [G.warehouse, G.inventory, G.reorder, G.indDistribution, G.indStone],
  "stone-marble-tiles": [G.inventory, G.gst, G.crm, G.indDistribution, G.indSpareParts],
  "cosmetics-fmcg": [G.ppic, G.indManufacturing, G.distributors, G.gst],
};

type Rule = { pattern: RegExp; links: GuideLink[] };

/** Keyword rules for blog posts. Order breaks ties. */
const ARTICLE_RULES: Rule[] = [
  { pattern: /\btally\b/g, links: [G.tallyAlt, G.migrateTally, G.orderToCash] },
  { pattern: /\b(excel|spreadsheets?)\b/g, links: [G.migrateExcel] },
  { pattern: /\bzoho\b/g, links: [G.migrateZoho] },
  { pattern: /\b(gst|e-invoic\w*|e-way)\b/g, links: [G.gst] },
  { pattern: /\b(warehouses?|godowns?|wms|bins?)\b/g, links: [G.warehouse] },
  { pattern: /\b(inventory|stock|reorder)\b/g, links: [G.inventory] },
  { pattern: /\b(reorder\w*|safety stock|stock-?outs?|lead times?)\b/g, links: [G.reorder] },
  { pattern: /\b(mismatch\w*|variances?|cycle counts?|physical counts?|stock-?takes?)\b/g, links: [G.stockMismatch] },
  { pattern: /\b(owners?|dashboards?|receivables|daily hustle)\b/g, links: [G.commandCenter] },
  { pattern: /\bdistribut\w*/g, links: [G.distributors, G.msmeDistributors, G.indDistribution] },
  { pattern: /\b(small business\w*|smbs?|smes?|msmes?)\b/g, links: [G.smallBusiness, G.msmeDistributors] },
  { pattern: /\b(payroll|attendance|hrms|employees?)\b/g, links: [G.hr] },
  { pattern: /\b(crm|leads?|follow-ups?)\b/g, links: [G.crm] },
  { pattern: /\b(cosmetic\w*|fmcg|formulation\w*)\b/g, links: [G.indCosmetics] },
  { pattern: /\b(manufactur\w*|bom|production|plant)\b/g, links: [G.indManufacturing, G.ppic] },
  { pattern: /\bspare[- ]parts?\b/g, links: [G.indSpareParts] },
  { pattern: /\b(marble|granite|tiles?|stone)\b/g, links: [G.indStone] },
  { pattern: /\b(ai|automation|whatsapp)\b/g, links: [G.ai] },
  { pattern: /\b(operating system|company os)\b/g, links: [G.companyOs] },
];

/**
 * Pick up to `limit` guide links for an article. Title matches count 5x body matches.
 * Falls back to broad pages so every post links at least two guides.
 */
export function guidesForArticle(title: string, body: string, limit = 5): GuideLink[] {
  const t = title.toLowerCase();
  const b = body.toLowerCase();
  const scores = new Map<string, { link: GuideLink; score: number; order: number }>();
  let order = 0;
  for (const rule of ARTICLE_RULES) {
    const hits = (t.match(rule.pattern)?.length ?? 0) * 5 + (b.match(rule.pattern)?.length ?? 0);
    for (const link of rule.links) {
      order += 1;
      if (hits === 0) continue;
      const prev = scores.get(link.href);
      if (prev) prev.score += hits;
      else scores.set(link.href, { link, score: hits, order });
    }
  }
  const ranked = [...scores.values()]
    .sort((a, z) => z.score - a.score || a.order - z.order)
    .map((s) => s.link);
  for (const fallback of [G.smallBusiness, G.companyOs]) {
    if (ranked.length >= 2) break;
    if (!ranked.some((l) => l.href === fallback.href)) ranked.push(fallback);
  }
  return ranked.slice(0, limit);
}
