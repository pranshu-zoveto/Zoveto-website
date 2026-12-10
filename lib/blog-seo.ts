/**
 * Search snippets for CMS (database) blog posts.
 *
 * CMS drafts carry "**SEO Title:**" / "**Meta Description:**" lines. The article body strips them,
 * but the stored excerpt was auto-built from the top of the draft, so Google showed
 * "Title SEO Title: ... Meta..." as the description (0% CTR on 2.5k+ impressions, Dec 2026).
 *
 * Order of preference for a CMS post:
 *   1. BLOG_SEO_OVERRIDES (hand-written from Search Console query data)
 *   2. The draft's own SEO Title / Meta Description lines
 *   3. The cleaned excerpt / title
 */

export type BlogSeo = { title: string; description: string };

/** Hand-tuned titles (<= ~55 chars before " | Zoveto") and descriptions (<= ~160 chars). */
export const BLOG_SEO_OVERRIDES: Record<string, BlogSeo> = {
  // GSC Sep-Dec 2026: "cheapest erp system" 1,178 impr at pos 3.5, "best erp for small business in india" 182 at 5.5,
  // "low cost erp for small business in india" 31 at 8.7. The post compares real costs, so say so.
  "best-erp-for-small-business-india-2026-honest-comparison-buying-guide": {
    title: "Best & Cheapest ERP for Small Business in India (2026)",
    description:
      "Tally, Busy, Zoho, Odoo, SAP Business One and Zoveto compared for Indian SMBs: real yearly costs, hidden implementation fees, and how to pick the right ERP.",
  },
  "how-to-replace-excel-with-erp-a-step-by-step-migration-guide-for-indian-smbs": {
    title: "Replace Excel with ERP: A Step-by-Step Guide (India)",
    description:
      "Moving from Excel sheets to an ERP? A practical plan for Indian SMBs: clean your masters, set opening stock, run both in parallel and cut over safely.",
  },
  "crm-for-spare-parts-dealers-india-managing-jcb-cat-mahindra-multi-brand-catalogs": {
    title: "CRM for Spare Parts Dealers in India: JCB, CAT, Mahindra",
    description:
      "How Indian spare parts dealers handle JCB, CAT and Mahindra catalogs, part-number search, enquiries and follow-ups in one CRM linked to live stock and billing.",
  },
  "erp-for-indian-manufacturing-smes-bom-production-orders-qc-batch-tracking-explained-8124": {
    title: "ERP for Manufacturing SMEs in India: BOM, QC & Batches",
    description:
      "How an ERP runs a small Indian factory: bills of materials, production orders, quality checks and batch tracking explained, and what to check before you buy.",
  },
};

const NOTE_MARKERS = /\s*(\*\*)?\s*(SEO Title|Meta Description|Target Keywords|URL Slug)\s*:?(\*\*)?\s*:/i;

function stripMarkdown(s: string): string {
  return s
    .replace(/\*\*|__|`/g, "")
    .replace(/^#+\s*/gm, "")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

/** Drops leaked draft notes ("SEO Title: ...") and markdown from a stored excerpt. */
export function cleanExcerpt(raw: string | null | undefined): string {
  if (!raw) return "";
  const cut = raw.search(NOTE_MARKERS);
  const text = stripMarkdown(cut >= 0 ? raw.slice(0, cut) : raw).replace(/\.\.\.$|…$/, "").trim();
  return text;
}

function readDraftLine(content: string, label: string): string | null {
  const re = new RegExp(`^\\s*\\*\\*${label}:\\*\\*\\s*(.+)$`, "mi");
  const m = content.match(re);
  return m?.[1] ? stripMarkdown(m[1]) : null;
}

function clip(s: string, max: number): string {
  if (s.length <= max) return s;
  const cut = s.slice(0, max - 1);
  return `${cut.slice(0, Math.max(cut.lastIndexOf(" "), max - 20)).trim()}…`;
}

/** Title + description for a CMS post's <title>, meta description, Open Graph and cards. */
export function cmsPostSeo(post: {
  slug: string;
  title: string;
  excerpt?: string | null;
  content?: string | null;
}): BlogSeo {
  const override = BLOG_SEO_OVERRIDES[post.slug];
  if (override) return override;
  const content = post.content ?? "";
  const draftTitle = readDraftLine(content, "SEO Title");
  const draftDesc = readDraftLine(content, "Meta Description");
  const excerpt = cleanExcerpt(post.excerpt);
  const fallbackDesc = excerpt && excerpt !== stripMarkdown(post.title) ? excerpt : "";
  return {
    title: clip(draftTitle || stripMarkdown(post.title), 60),
    description: clip(draftDesc || fallbackDesc || stripMarkdown(post.title), 160),
  };
}

/**
 * CMS posts write FAQs as "**Q: question?**" followed by the answer in the same paragraph.
 * Pull them out of the rendered HTML for FAQPage structured data.
 */
export function faqsFromCmsHtml(html: string): { question: string; answer: string }[] {
  const out: { question: string; answer: string }[] = [];
  const re = /<p>\s*<strong>\s*Q:\s*([^<]+?)\s*<\/strong>\s*(?:<br\s*\/?>)?\s*([\s\S]*?)<\/p>/gi;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html)) && out.length < 10) {
    const question = m[1].trim();
    const answer = m[2].replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
    if (question.endsWith("?") && answer.length > 20) out.push({ question, answer });
  }
  return out;
}
