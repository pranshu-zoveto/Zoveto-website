import Link from "next/link";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { Button } from "@/components/ui/Button";
import { EARLY_ACCESS_CTA_HREF, VIEW_PRICING_CTA_HREF, VIEW_PRICING_CTA_LABEL } from "@/lib/marketing-cta";
import { SYSTEM_BOUNDARIES, SYSTEM_FAQS, SYSTEM_ORDER_STEPS, SYSTEM_TEAM_VIEWS } from "@/lib/system-page";

const H2 = "text-2xl font-semibold tracking-tight text-foreground md:text-3xl";
const P = "max-w-[65ch] text-base leading-relaxed text-muted";
const LINK = "font-medium text-blue underline-offset-4 hover:underline";

/** Server-friendly long-form body for /system: one order followed from enquiry to payment. */
export function SystemOrderWalkthrough() {
  return (
    <div className="container relative z-10 mx-auto max-w-4xl space-y-16 px-4 py-20 sm:px-6 md:space-y-20 md:py-28">
      <section aria-labelledby="system-order">
        <h2 id="system-order" className={H2}>
          One order, followed from enquiry to payment
        </h2>
        <p className={`mt-4 ${P}`}>
          The easiest way to understand an integrated system is to follow one order through it. Here is a normal order at
          an Indian distributor or manufacturer, and what each step changes for the next team.
        </p>
        <ol className="mt-8 space-y-7">
          {SYSTEM_ORDER_STEPS.map((step, i) => (
            <li key={step.title} className="flex gap-4">
              <span className="w-7 shrink-0 pt-0.5 text-sm font-semibold tabular-nums text-blue">{i + 1}.</span>
              <div className="min-w-0">
                <h3 className="text-lg font-semibold tracking-tight text-foreground">{step.title}</h3>
                <p className="mt-1.5 max-w-[65ch] text-sm leading-relaxed text-muted md:text-base">
                  {step.body}{" "}
                  <Link href={step.href} className={LINK}>
                    {step.module}
                  </Link>
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="system-teams">
        <h2 id="system-teams" className={H2}>
          What each team sees, and what it stops doing
        </h2>
        <div className="mt-6 overflow-x-auto rounded-2xl border border-border bg-card">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead className="border-b border-border bg-surface text-foreground">
              <tr>
                <th scope="col" className="px-5 py-3 font-semibold">Team</th>
                <th scope="col" className="px-5 py-3 font-semibold">Sees on the same record</th>
                <th scope="col" className="px-5 py-3 font-semibold">Stops doing</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-muted">
              {SYSTEM_TEAM_VIEWS.map((row) => (
                <tr key={row.team}>
                  <th scope="row" className="px-5 py-3 font-medium text-foreground">{row.team}</th>
                  <td className="px-5 py-3">{row.sees}</td>
                  <td className="px-5 py-3">{row.stops}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="system-boundaries">
        <h2 id="system-boundaries" className={H2}>
          What the system does not do
        </h2>
        <ul className="mt-5 max-w-[65ch] list-disc space-y-2.5 pl-5 text-base leading-relaxed text-muted marker:text-blue">
          {SYSTEM_BOUNDARIES.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="system-fit">
        <h2 id="system-fit" className={H2}>
          Who needs this, and who does not yet
        </h2>
        <p className={`mt-4 ${P}`}>
          One record pays off when several people touch each order: a sales team, a godown, a purchase desk and accounts.
          That is why Zoveto is built for{" "}
          <Link href="/erp-software-distributors-india" className={LINK}>ERP for MSME distributors in India</Link>, traders and{" "}
          <Link href="/industries/manufacturing" className={LINK}>manufacturers</Link>. If one person sells, packs and
          bills from a single shop, a billing app is enough for now.
        </p>
        <p className={`mt-4 ${P}`}>
          To check the fit, take last week&apos;s most troublesome order and count how many times its details were typed
          again. Bring that order to the demo and we will run it through the steps above. The{" "}
          <Link href="/implementation" className={LINK}>implementation page</Link> explains how a rollout is planned.
        </p>
      </section>

      <section aria-labelledby="system-faq">
        <h2 id="system-faq" className={`mb-6 ${H2}`}>
          Questions about how it fits together
        </h2>
        <FaqAccordion items={SYSTEM_FAQS} idPrefix="system" />
      </section>

      <section aria-labelledby="system-cta" className="rounded-2xl border border-blue/25 bg-blue/[0.06] p-6 md:p-10">
        <h2 id="system-cta" className="text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          See your own order go through it
        </h2>
        <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-muted md:text-base">
          The demo is a walkthrough on your items and customers. Qualified teams then get a 14-day free trial.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href={EARLY_ACCESS_CTA_HREF}>
            <Button variant="primary" size="lg" className="min-h-[48px] px-8">Book a demo</Button>
          </Link>
          <Link href={VIEW_PRICING_CTA_HREF}>
            <Button variant="outline" size="lg" className="min-h-[48px] px-8">{VIEW_PRICING_CTA_LABEL}</Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
