/**
 * Shared types and helpers for standalone Company Operating System pillar pages.
 * Copy lives in the page data modules. Visible FAQ text must match FAQPage JSON-LD.
 */

export type PillarFaq = { q: string; a: string };

export type PillarLink = { href: string; label: string };

export const PILLAR_TRIAL_HREF = "/contact?intent=trial" as const;
export const PILLAR_DEMO_HREF = "/contact?intent=demo" as const;
export const PILLAR_PRICING_HREF = "/pricing" as const;
export const ORDER_TO_CASH_COMMERCIAL_PATH = "/order-to-cash-software-india" as const;
export const ORDER_TO_CASH_GUIDE_PATH = "/blog/order-to-cash-software-for-msme-distributors" as const;
export const ERP_DISTRIBUTORS_PATH = "/erp-software-distributors-india" as const;

export const PILLAR_OG_IMAGE = {
  url: "/og/zoveto-og-1200x630.png",
  width: 1200,
  height: 630,
} as const;

/** Count words in pillar body copy, excluding chrome. Used by tests. */
export function countPillarWords(parts: readonly string[]): number {
  return parts
    .join(" ")
    .replace(/\s+/g, " ")
    .trim()
    .split(" ")
    .filter(Boolean).length;
}

export function collectFaqText(faqs: readonly PillarFaq[]): string[] {
  return faqs.flatMap((f) => [f.q, f.a]);
}
