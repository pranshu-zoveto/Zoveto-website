import Link from "next/link";
import { HOME_CONTAINER } from "@/lib/home-layout";
import { getPublicIndustries } from "@/lib/industries";
import { ZoviPhoneDemo } from "@/components/sections/home/ZoviPhoneDemo";

/** Short labels for the homepage industry links (full names live on the industry pages). */
const INDUSTRY_LINK_LABELS: Record<string, string> = {
  manufacturing: "Manufacturing",
  distribution: "Distribution",
  "spare-parts-trading": "Spare parts trading",
  warehousing: "Warehousing",
  "stone-marble-tiles": "Marble, granite & tiles",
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
    body: "Cash, stock and order questions answered from the same records as the web Command Center.",
  },
] as const;

/** Homepage band: Zovi on WhatsApp (animated phone demo) + industry entry points. */
export function HomeOwnersAndIndustries() {
  const industries = getPublicIndustries();
  return (
    <section aria-labelledby="owners-whatsapp-heading" className="py-14 md:py-16">
      <div className={HOME_CONTAINER}>
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-16">
          <div className="min-w-0">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-blue">Zovi AI</p>
            <h2
              id="owners-whatsapp-heading"
              className="text-balance text-[clamp(1.875rem,6.5vw,2.5rem)] font-semibold leading-[1.12] tracking-tight text-foreground"
            >
              Run your company from WhatsApp.
            </h2>
            <p className="mt-4 max-w-[56ch] text-pretty text-base leading-relaxed text-muted sm:text-lg">
              Zovi is Zoveto&apos;s AI on WhatsApp. Owners and managers ask about cash, stock and orders by text or a
              Hindi/English voice note, get a ranked to-do list every morning, and act on it in the chat.
            </p>

            <ul className="mt-6 space-y-4">
              {OWNER_POINTS.map((point) => (
                <li key={point.title} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue" aria-hidden />
                  <div className="min-w-0">
                    <h3 className="text-[16px] font-semibold tracking-tight text-foreground">{point.title}</h3>
                    <p className="mt-0.5 text-[15px] leading-relaxed text-muted">{point.body}</p>
                  </div>
                </li>
              ))}
            </ul>

            <p className="mt-5 text-[13px] text-muted-2">
              Needs a WhatsApp Business number. Every figure comes from posted records; actions wait for your YES.
            </p>
            <p className="mt-2 text-sm">
              <Link
                href="/whatsapp"
                className="inline-flex min-h-11 items-center font-semibold text-blue underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue/40"
              >
                Meet Zovi →
              </Link>
            </p>
          </div>

          <ZoviPhoneDemo />
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-border pt-8">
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
