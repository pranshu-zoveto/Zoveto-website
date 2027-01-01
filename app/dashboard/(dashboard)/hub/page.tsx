import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/db";
import { HUB_CAMPAIGNS_KEY, mergeHubCampaigns, type HubCampaign } from "@/lib/hub/campaigns";
import { getHubReport, type HubReport } from "@/lib/hub/report";
import { CampaignManager } from "./components/CampaignManager";

export const dynamic = "force-dynamic";
export const metadata = { title: "Hub and QR codes" };

const RANGES = [7, 30, 90] as const;
const MEDIUM: Record<string, string> = { qr: "QR scan", link: "Campaign link", direct: "Direct" };
const words = (event: string) => event.replace(/_/g, " ");

export default async function HubDashboardPage({ searchParams }: { searchParams: Promise<{ days?: string }> }) {
  const session = await getServerSession(authOptions);
  if (!session?.user) redirect("/dashboard/login");

  const asked = Number((await searchParams).days);
  const days = RANGES.find((d) => d === asked) ?? 30;

  let campaigns: HubCampaign[] = mergeHubCampaigns(null);
  let report: HubReport | null = null;
  try {
    const row = await prisma.systemSetting.findUnique({ where: { key: HUB_CAMPAIGNS_KEY } });
    campaigns = mergeHubCampaigns(row?.value);
    report = await getHubReport(new Date(Date.now() - days * 86_400_000));
  } catch (err) {
    console.error("[hub] dashboard read failed", err);
  }
  const name = (ref: string | null) => (ref ? campaigns.find((c) => c.ref === ref)?.label ?? `${ref} (not in your list)` : "No campaign");

  const th = "px-4 py-3 text-right font-medium first:text-left";
  const td = "px-4 py-3 text-right tabular-nums first:text-left";

  return (
    <div className="mx-auto max-w-6xl">
      <h1 className="text-3xl font-bold tracking-tight text-zinc-100">Hub and QR codes</h1>
      <p className="mt-2 text-zinc-400">Create campaigns, download print files and see what each one brings in.</p>

      <div className="mt-10 flex items-center justify-between gap-4">
        <h2 className="text-lg font-semibold text-zinc-100">Results</h2>
        <nav aria-label="Period" className="flex gap-1">
          {RANGES.map((d) => (
            <Link
              key={d}
              href={`/dashboard/hub?days=${d}`}
              aria-current={d === days ? "page" : undefined}
              className={`flex items-center rounded-lg px-3 text-sm ${d === days ? "bg-zinc-800 text-zinc-100" : "text-zinc-400 hover:text-zinc-100"}`}
            >
              {d} days
            </Link>
          ))}
        </nav>
      </div>

      {report === null ? (
        <p role="alert" className="mt-4 rounded-lg border border-zinc-800 p-6 text-zinc-300">
          Results could not be loaded from the database. Campaigns and QR downloads below still work.
        </p>
      ) : report.rows.length === 0 ? (
        <p className="mt-4 rounded-lg border border-zinc-800 p-6 text-zinc-300">No hub visits in this period yet.</p>
      ) : (
        <>
          <div className="mt-4 overflow-x-auto rounded-lg border border-zinc-800">
            <table className="w-full min-w-[760px] text-sm text-zinc-200">
              <thead className="border-b border-zinc-800 text-zinc-400">
                <tr>
                  <th scope="col" className={th}>Campaign</th>
                  <th scope="col" className={th}>Arrived by</th>
                  <th scope="col" className={th}>Views</th>
                  <th scope="col" className={th}>Visitors*</th>
                  <th scope="col" className={th}>Contact actions</th>
                  <th scope="col" className={th}>Enquiries</th>
                  <th scope="col" className={th}>Demo requests</th>
                  <th scope="col" className={th}>Leads per 100 views</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800">
                {report.rows.map((r) => (
                  <tr key={`${r.campaign}|${r.medium}`}>
                    <td className={td}>{name(r.campaign)}</td>
                    <td className={td}>{MEDIUM[r.medium ?? ""] ?? "Unknown"}</td>
                    <td className={td}>{r.views}</td>
                    <td className={td}>{r.visitors}</td>
                    <td className={td}>{r.actions}</td>
                    <td className={td}>{r.enquiries}</td>
                    <td className={td}>{r.demos}</td>
                    <td className={td}>{r.views ? (((r.enquiries + r.demos) / r.views) * 100).toFixed(1) : "–"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-sm text-zinc-400">
            *Only people who accepted analytics cookies can be told apart. Views count everyone except those who declined.
          </p>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {[
              { title: "What people do", list: report.events.map((e) => ({ k: words(e.event), n: e.count })) },
              { title: "Industries opened", list: report.industries.map((e) => ({ k: e.label ?? "Unknown", n: e.count })) },
              { title: "Files downloaded", list: report.downloads.map((e) => ({ k: e.label?.split("/").pop() ?? "Unknown", n: e.count })) },
            ].map((b) => (
              <div key={b.title}>
                <h3 className="text-sm font-semibold text-zinc-100">{b.title}</h3>
                <ul className="mt-2 divide-y divide-zinc-800 text-sm text-zinc-300">
                  {b.list.length === 0 ? <li className="py-2 text-zinc-400">Nothing yet</li> : null}
                  {b.list.map((i) => (
                    <li key={i.k} className="flex justify-between gap-4 py-2">
                      <span className="min-w-0 break-words">{i.k}</span>
                      <span className="tabular-nums">{i.n}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </>
      )}

      <CampaignManager campaigns={campaigns} />
    </div>
  );
}
