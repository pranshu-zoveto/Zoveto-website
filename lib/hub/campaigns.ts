/**
 * Hub campaigns and attribution rules. No Node, Prisma or browser imports: the page, the API and the
 * dashboard all use this file.
 *
 * A campaign is only a label. Any well-formed `ref` is accepted by the page, so a new campaign needs no
 * deploy; staff name it in /dashboard/hub and it is stored in SystemSetting under HUB_CAMPAIGNS_KEY.
 */
import { canonicalUrl } from "@/lib/site";

export const HUB_PATH = "/hub" as const;
export const HUB_UTM_SOURCE = "hub" as const;
export const HUB_CAMPAIGNS_KEY = "hub_campaigns" as const;
export const MAX_HUB_CAMPAIGNS = 200;

export type HubCampaign = { ref: string; label: string; industry?: HubIndustryKey };

/** Campaigns that always exist. Staff can add more in the dashboard. */
export const DEFAULT_HUB_CAMPAIGNS: readonly HubCampaign[] = [
  { ref: "business-card", label: "Company business card" },
  { ref: "founder-ceo", label: "Founder card, CEO" },
  { ref: "founder-cto", label: "Founder card, CTO" },
  { ref: "exhibition", label: "Exhibition stall" },
  { ref: "brochure", label: "Brochure" },
  { ref: "sales-team", label: "Sales team" },
  { ref: "office", label: "Office display" },
  { ref: "presentation", label: "Presentation slides" },
];

/** Lowercase words joined by single hyphens, 2 to 40 characters. Nothing else gets into analytics or leads. */
const REF_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function parseHubRef(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const ref = value.trim().toLowerCase();
  if (ref.length < 2 || ref.length > 40 || !REF_PATTERN.test(ref)) return null;
  // A long run of digits is more likely a phone or account number than a campaign name.
  if (/\d{7,}/.test(ref.replace(/-/g, ""))) return null;
  return ref;
}

/** Short keys for /hub?industry=…, mapped to the site's own industry slugs. */
export const HUB_INDUSTRY_KEYS = {
  fmcg: "cosmetics-fmcg",
  cosmetics: "cosmetics-fmcg",
  manufacturing: "manufacturing",
  distribution: "distribution",
  trading: "distribution",
  automotive: "spare-parts-trading",
  "spare-parts": "spare-parts-trading",
  warehousing: "warehousing",
  tiles: "stone-marble-tiles",
  marble: "stone-marble-tiles",
} as const;
export type HubIndustryKey = keyof typeof HUB_INDUSTRY_KEYS;
export type HubIndustrySlug = (typeof HUB_INDUSTRY_KEYS)[HubIndustryKey];

export function parseHubIndustry(value: unknown): HubIndustrySlug | null {
  if (typeof value !== "string") return null;
  const key = value.trim().toLowerCase();
  if (Object.prototype.hasOwnProperty.call(HUB_INDUSTRY_KEYS, key)) return HUB_INDUSTRY_KEYS[key as HubIndustryKey];
  return (Object.values(HUB_INDUSTRY_KEYS) as string[]).includes(key) ? (key as HubIndustrySlug) : null;
}

/**
 * How the visit arrived. "qr" only when the address carries via=qr, which only generated QR codes do.
 * A ref without it is a shared or typed campaign link, and no ref at all is direct.
 */
export type HubMedium = "qr" | "link" | "direct";
export type HubAttribution = { ref: string | null; medium: HubMedium; industry: HubIndustrySlug | null };

export function parseHubAttribution(params: URLSearchParams): HubAttribution {
  const ref = parseHubRef(params.get("ref"));
  const viaQr = params.get("via") === "qr";
  return { ref, medium: viaQr ? "qr" : ref ? "link" : "direct", industry: parseHubIndustry(params.get("industry")) };
}

/** The same three UTM fields the rest of the site, the leads table and GA4 already use. */
export function hubUtm(a: HubAttribution): { utm_source: string; utm_medium: string; utm_campaign?: string } {
  return { utm_source: HUB_UTM_SOURCE, utm_medium: a.medium, ...(a.ref ? { utm_campaign: a.ref } : {}) };
}

/** Address encoded in a printed QR code. */
export function hubQrUrl(ref: string, industry?: string | null): string {
  const clean = parseHubRef(ref);
  if (!clean) throw new Error("Invalid campaign ref");
  const params = new URLSearchParams({ ref: clean, via: "qr" });
  if (industry && parseHubIndustry(industry)) params.set("industry", industry);
  return `${canonicalUrl(HUB_PATH)}?${params.toString()}`;
}

/** Reads the stored JSON defensively: bad rows are dropped, defaults always stay. */
export function mergeHubCampaigns(stored: string | null | undefined): HubCampaign[] {
  const byRef = new Map<string, HubCampaign>(DEFAULT_HUB_CAMPAIGNS.map((c) => [c.ref, c]));
  let rows: unknown = [];
  try {
    rows = stored ? JSON.parse(stored) : [];
  } catch {
    rows = [];
  }
  if (Array.isArray(rows)) {
    for (const row of rows.slice(0, MAX_HUB_CAMPAIGNS)) {
      if (!row || typeof row !== "object") continue;
      const r = row as Record<string, unknown>;
      const ref = parseHubRef(r.ref);
      const label = typeof r.label === "string" ? r.label.trim().slice(0, 80) : "";
      if (!ref || !label) continue;
      const industry =
        typeof r.industry === "string" && r.industry in HUB_INDUSTRY_KEYS ? (r.industry as HubIndustryKey) : undefined;
      byRef.set(ref, { ref, label, ...(industry ? { industry } : {}) });
    }
  }
  return Array.from(byRef.values());
}
