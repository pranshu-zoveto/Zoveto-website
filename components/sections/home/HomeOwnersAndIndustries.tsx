import Link from "next/link";
import { HOME_CONTAINER } from "@/lib/home-layout";
import { getPublicIndustries } from "@/lib/industries";

/** Short labels for the homepage industry links (full names live on the industry pages). */
const INDUSTRY_LINK_LABELS: Record<string, string> = {
  manufacturing: "Manufacturing",
  distribution: "Distribution",
  "spare-parts-trading": "Spare parts trading",
  warehousing: "Warehousing",
  "stone-marble-tiles": "Stone CRM desk",
  "cosmetics-fmcg": "Cosmetics & FMCG",
};

const OWNER_POINTS = [
  {
    title: "Daily Hustle List every morning",
    body: "A ranked to-do list from posted receivables, stuck orders, quiet customers, and stock risk. Mark DONE or SKIP in the chat.",
  },
  {
    title: "Leak alerts",
    body: "Below-cost sales, large discounts, and credit to overdue customers flagged within minutes, not at month end.",
  },
  {
    title: "Answers with evidence",
    body: "Cash, stock, and order questions answered from the same records as the web Command Center. Actions wait for your YES.",
  },
] as const;

/** Homepage band: owner WhatsApp surface + industry entry points (server component, no client JS). */
export function HomeOwnersAndIndustries() {
  const industries = getPublicIndustries();
  return (
    <section aria-labelledby="owners-whatsapp-heading" className="py-14 md:py-16">
      <div className={HOME_CONTAINER}>
        <div className="max-w-2xl">
          <h2
            id="owners-whatsapp-heading"
            className="text-[clamp(1.75rem,2.6vw,2.5rem)] font-semibold leading-tight tracking-tight text-foreground"
          >
            Owners run mornings on WhatsApp
          </h2>
          <p className="mt-3 max-w-[62ch] text-pretty text-sm leading-relaxed text-muted sm:text-base">
            Zovi, our AI on WhatsApp, lets verified owners and managers ask about cash, stock, and orders by text or Hindi/English voice
            note. Requires a WhatsApp Business number; AI explains, but every figure comes from posted records.
          </p>
        </div>

        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {OWNER_POINTS.map((point) => (
            <li key={point.title} className="rounded-xl border border-border bg-card px-5 py-6">
              <h3 className="text-base font-semibold tracking-tight text-foreground">{point.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{point.body}</p>
            </li>
          ))}
        </ul>

        <p className="mt-4 text-sm">
          <Link
            href="/whatsapp"
            className="inline-flex min-h-11 items-center font-semibold text-blue underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue/40"
          >
            Meet Zovi →
          </Link>
        </p>

        <div className="mt-8 flex flex-col gap-4 border-t border-border pt-8">
          <h2 className="shrink-0 text-lg font-semibold tracking-tight text-foreground sm:text-xl">Built for these operations</h2>
          <ul className="flex flex-wrap gap-2.5">
            {industries.map((ind) => (
              <li key={ind.slug}>
                <Link
                  href={`/industries/${ind.slug}`}
                  className="inline-flex min-h-11 items-center rounded-full border border-border bg-card px-4 text-sm font-medium text-foreground transition-colors hover:border-foreground/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue/40"
                >
                  {INDUSTRY_LINK_LABELS[ind.slug] ?? ind.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
