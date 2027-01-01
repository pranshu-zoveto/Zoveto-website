/** Hub figures for the dashboard, from the TrackingEvent and Lead tables the site already fills. */
import prisma from "@/lib/db";
import { HUB_UTM_SOURCE } from "@/lib/hub/campaigns";

export type HubRow = {
  campaign: string | null;
  medium: string | null;
  views: number;
  visitors: number;
  actions: number;
  enquiries: number;
  demos: number;
};
export type HubCount = { event: string; label: string | null; count: number };
export type HubReport = { rows: HubRow[]; events: HubCount[]; industries: HubCount[]; downloads: HubCount[] };

const ACTIONS = ["demo_booking_click", "whatsapp_click", "phone_click", "email_click", "vcard_download", "pricing_click", "trial_click"];

export async function getHubReport(since: Date): Promise<HubReport> {
  const [events, leads, labels] = await Promise.all([
    prisma.$queryRaw<{ campaign: string | null; medium: string | null; event: string; count: number; sessions: number }[]>`
      SELECT "utmCampaign" AS campaign, "utmMedium" AS medium, "eventName" AS event,
             COUNT(*)::int AS count, COUNT(DISTINCT "sessionId")::int AS sessions
      FROM "TrackingEvent"
      WHERE "utmSource" = ${HUB_UTM_SOURCE} AND "pagePath" = '/hub' AND "createdAt" >= ${since}
      GROUP BY 1, 2, 3`,
    // Leads are counted from the leads table, not from browser events, so the numbers match the CRM.
    prisma.$queryRaw<{ campaign: string | null; medium: string | null; enquiries: number; demos: number }[]>`
      SELECT "utmCampaign" AS campaign, "utmMedium" AS medium,
             COUNT(*) FILTER (WHERE "sourceUrl" LIKE '%/hub')::int AS enquiries,
             COUNT(*) FILTER (WHERE "sourceUrl" NOT LIKE '%/hub' OR "sourceUrl" IS NULL)::int AS demos
      FROM "Lead"
      WHERE "utmSource" = ${HUB_UTM_SOURCE} AND "createdAt" >= ${since}
      GROUP BY 1, 2`,
    prisma.$queryRaw<HubCount[]>`
      SELECT "eventName" AS event, metadata->>'label' AS label, COUNT(*)::int AS count
      FROM "TrackingEvent"
      WHERE "utmSource" = ${HUB_UTM_SOURCE} AND "createdAt" >= ${since}
        AND "eventName" IN ('industry_selected', 'brochure_download')
      GROUP BY 1, 2 ORDER BY 3 DESC LIMIT 60`,
  ]);

  const rows = new Map<string, HubRow>();
  const row = (campaign: string | null, medium: string | null) => {
    const key = `${campaign ?? ""}|${medium ?? ""}`;
    let r = rows.get(key);
    if (!r) rows.set(key, (r = { campaign, medium, views: 0, visitors: 0, actions: 0, enquiries: 0, demos: 0 }));
    return r;
  };
  const totals = new Map<string, number>();
  for (const e of events) {
    const r = row(e.campaign, e.medium);
    if (e.event === "hub_view") {
      r.views += e.count;
      r.visitors += e.sessions;
    }
    if (ACTIONS.includes(e.event)) r.actions += e.count;
    totals.set(e.event, (totals.get(e.event) ?? 0) + e.count);
  }
  for (const l of leads) {
    const r = row(l.campaign, l.medium);
    r.enquiries += l.enquiries;
    r.demos += l.demos;
  }
  return {
    rows: Array.from(rows.values()).sort((a, b) => b.views - a.views || b.enquiries + b.demos - a.enquiries - a.demos),
    events: Array.from(totals, ([event, count]) => ({ event, label: null, count })).sort((a, b) => b.count - a.count),
    industries: labels.filter((l) => l.event === "industry_selected"),
    downloads: labels.filter((l) => l.event === "brochure_download"),
  };
}
