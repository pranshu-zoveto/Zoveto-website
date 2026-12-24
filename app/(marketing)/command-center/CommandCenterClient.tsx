"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { EARLY_ACCESS_CTA_HREF, EARLY_ACCESS_CTA_LABEL } from "@/lib/marketing-cta";
import BackgroundComponents from "@/components/ui/background-components";
import { FluidMarketingSection } from "@/components/layout/FluidMarketingSection";
import { RevealOnScroll } from "@/components/layout/RevealOnScroll";
import { bandIndexForSection } from "@/lib/marketing-bands";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { COMMAND_CENTER_FAQS, COMMAND_CENTER_GUIDE, COMMAND_CENTER_RELATED } from "@/lib/command-center-page";

const SCREENSHOT_SRC = "/screenshots/command-center.jpg";
const SCREENSHOT_ALT =
  "Zoveto Command Center Owner overview. Connected surfaces for Priorities, MIS and KPIs, Growth, and Insights sit above the ops desk, role views, and a client ROI board.";

const QUEUE_ITEMS = [
  {
    title: "Approvals waiting",
    body: "The ops desk names the queue first. Work that needs a decision is listed here, not buried in a module you have to remember to open.",
  },
  {
    title: "Cash risk",
    body: "On this still, Owner view is cash, risk, and cross-module attention. Finance is a role on the same desk, not a separate Monday export.",
  },
  {
    title: "Agent outcomes with evidence",
    body: "Recent agent work lands with evidence attached. Open the row to the underlying record instead of trusting a summary that cannot be drilled.",
  },
] as const;

const CHANNEL_CARDS = [
  {
    title: "Owner mornings on WhatsApp",
    points: [
      "Zovi sends a Daily Hustle List: a ranked daily plan from receivables, stuck orders, quiet customers, and stock risk.",
      "Reply DONE or SKIP; impact is re-measured from the same records the next day.",
      "Leak alerts for below-cost sales, large discounts, and credit to overdue accounts.",
      "Needs the WhatsApp Business Cloud API; messages outside the 24-hour window use approved Meta templates.",
    ],
  },
  {
    title: "Recommendations that must show evidence",
    points: [
      "Every recommendation links back to the source records it came from.",
      "Actions are confirmed by a person and can be reversed where the workflow allows.",
      "No invented KPIs: written summaries only explain figures that exist in posted data.",
    ],
  },
] as const;

const BANDS = [
  { name: "Priorities", job: "Decisions" },
  { name: "MIS & KPIs", job: "Inventory and margin" },
  { name: "Growth", job: "Safe automation" },
  { name: "Insights", job: "Impact and health" },
] as const;

const SIDEBAR_GROUPS = [
  {
    label: "Overview",
    items: ["Ops standup", "Weekly review", "Incidents", "Workspace health"],
  },
  {
    label: "Control",
    items: ["Priorities", "Insights", "Control tower", "MIS & KPIs", "Event log"],
  },
  {
    label: "Working capital",
    items: ["Inventory velocity", "ABC planning", "Customer health", "Workforce signals"],
  },
] as const;

export function CommandCenterClient() {
  return (
    <div className="space-y-0 pb-16 md:pb-24">
      <FluidMarketingSection band={bandIndexForSection(0)} stackBase>
        <section className="float-card min-w-0 overflow-hidden px-6 py-12 md:px-10 md:py-16 lg:px-12">
          <div className="grid w-full min-w-0 items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-blue">
                Command Center
              </p>
              <h1 className="mt-4 max-w-xl text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.08]">
                Owner Command Center: today&apos;s queue, not a dashboard
              </h1>
              <p className="mt-5 max-w-full text-base leading-relaxed text-muted md:max-w-lg md:text-lg">
                Live stock, stuck orders, receivables and cash risk from your own posted records, ranked into what
                needs a decision today. On the web, and on WhatsApp every morning. Switch role when the job changes.
              </p>
              <div className="mt-8">
                <a
                  href="#surfaces"
                  className="inline-flex items-center gap-2 rounded-xl border border-foreground/15 bg-foreground px-6 py-3 text-sm font-semibold text-background transition-colors hover:bg-foreground/90"
                >
                  See what it shows
                </a>
              </div>
            </div>
            <figure className="min-w-0 w-full max-w-full">
              <div className="relative aspect-[1920/894] w-full overflow-hidden rounded-lg border border-border bg-background">
                <Image
                  src={SCREENSHOT_SRC}
                  alt={SCREENSHOT_ALT}
                  fill
                  priority
                  className="object-cover object-top"
                  sizes="(min-width: 1024px) 36rem, 100vw"
                />
              </div>
              <figcaption className="mt-3 max-w-prose text-xs leading-relaxed text-muted">
                Owner overview from a live workspace. Connected surfaces, ops desk, role views, and the client ROI
                board.
              </figcaption>
            </figure>
          </div>
        </section>
      </FluidMarketingSection>

      <FluidMarketingSection band={bandIndexForSection(1)} overlapTop stackBase>
        <section id="surfaces" className="scroll-mt-28 pt-8 md:pt-10">
          <div className="container mx-auto max-w-content px-4 sm:px-6">
            <div className="mb-8 max-w-2xl md:mb-10">
              <h2 className="text-[clamp(1.9rem,2.6vw,2.5rem)] font-semibold tracking-tight text-foreground">
                What this screen actually surfaces
              </h2>
              <p className="mt-3 max-w-[65ch] text-sm leading-relaxed text-muted md:text-base">
                The Owner overview below is the same screen shown on the homepage. Each item on it is a record your team
                already posted, not a number typed into a report.
              </p>
            </div>
            <RevealOnScroll>
              <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
                <ol className="reveal-item space-y-6 lg:col-span-7">
                  {QUEUE_ITEMS.map((item, index) => (
                    <li key={item.title} className="border-b border-border pb-6 last:border-b-0 last:pb-0">
                      <p className="font-sans text-[11px] font-semibold tabular-nums text-muted-2">
                        {String(index + 1).padStart(2, "0")}
                      </p>
                      <h3 className="mt-2 text-lg font-semibold tracking-tight text-foreground">{item.title}</h3>
                      <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-muted">{item.body}</p>
                    </li>
                  ))}
                </ol>
                <aside className="reveal-item lg:col-span-5">
                  <div className="rounded-xl border border-border bg-card px-5 py-6 sm:px-6">
                    <h3 className="text-lg font-semibold tracking-tight text-foreground">View as a role</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      The same desk switches to Owner, Sales, Warehouse, or Finance. Owner is cash, risk, and
                      cross-module attention. The other roles stay on this screen so the queue is not CRM-only.
                    </p>
                    <ul className="mt-5 grid grid-cols-2 gap-2">
                      {["Owner", "Sales", "Warehouse", "Finance"].map((role) => (
                        <li
                          key={role}
                          className="rounded-lg border border-border bg-surface px-3 py-2 text-sm font-medium text-foreground"
                        >
                          {role}
                        </li>
                      ))}
                    </ul>
                  </div>
                </aside>
              </div>
            </RevealOnScroll>
          </div>
        </section>
      </FluidMarketingSection>

      <FluidMarketingSection band={bandIndexForSection(2)} overlapTop stackBase>
        <section className="pt-8 md:pt-10">
          <div className="container mx-auto max-w-content px-4 sm:px-6">
            <div className="mb-8 max-w-2xl md:mb-10">
              <h2 className="text-[clamp(1.9rem,2.6vw,2.5rem)] font-semibold tracking-tight text-foreground">
                One job per band
              </h2>
              <p className="mt-3 max-w-[65ch] text-sm leading-relaxed text-muted md:text-base">
                Connected surfaces on this overview are four named bands. Each band carries one job, so inventory
                margin does not sit inside a decisions list, and automation does not hide inside a KPI wall.
              </p>
            </div>
            <RevealOnScroll>
              <dl className="reveal-item grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2">
                {BANDS.map((band) => (
                  <div key={band.name} className="bg-card px-5 py-5 sm:px-6">
                    <dt className="text-sm font-semibold text-foreground">{band.name}</dt>
                    <dd className="mt-1 text-sm text-muted">{band.job}</dd>
                  </div>
                ))}
              </dl>
              <div className="reveal-item mt-8 grid gap-6 border-t border-border pt-8 md:grid-cols-3">
                {SIDEBAR_GROUPS.map((group) => (
                  <div key={group.label}>
                    <p className="text-sm font-semibold text-foreground">{group.label}</p>
                    <ul className="mt-3 space-y-1.5 text-sm text-muted">
                      {group.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <p className="reveal-item mt-8 max-w-[65ch] text-sm leading-relaxed text-muted">
                The left nav follows the same rule: weekly review, incidents, working capital, growth governance. You
                pick the job, then open the band. You do not scroll a mixed chart wall hoping the right number appears.
              </p>
            </RevealOnScroll>
          </div>
        </section>
      </FluidMarketingSection>

      <FluidMarketingSection band={bandIndexForSection(3)} overlapTop stackBase>
        <section id="not-a-dashboard" className="scroll-mt-28 pt-8 md:pt-10">
          <div className="container mx-auto max-w-content px-4 sm:px-6">
            <div className="mb-8 max-w-2xl md:mb-10">
              <h2 className="text-[clamp(1.9rem,2.6vw,2.5rem)] font-semibold tracking-tight text-foreground">
                Not a CRM dashboard
              </h2>
              <p className="mt-3 max-w-[65ch] text-sm leading-relaxed text-muted md:text-base">
                Command Center sits above CRM, warehouse, and finance. The still on this page is an Owner queue, not a
                pipeline board.
              </p>
            </div>
            <div className="overflow-hidden rounded-xl border border-border">
              <div className="grid md:grid-cols-2">
                <div className="border-b border-border bg-surface px-6 py-8 md:border-b-0 md:border-r md:px-8 md:py-10">
                  <h3 className="text-xl font-semibold tracking-tight text-foreground md:text-2xl">
                    A generic CRM dashboard
                  </h3>
                  <ul className="mt-5 space-y-3 text-sm leading-relaxed text-muted">
                    <li>Pipeline charts that live inside sales software.</li>
                    <li>Activity feeds and chat that cannot open the warehouse or finance record.</li>
                    <li>Numbers that stop at the CRM boundary, then get pasted into a review deck.</li>
                  </ul>
                </div>
                <div className="bg-card px-6 py-8 md:px-8 md:py-10">
                  <h3 className="text-xl font-semibold tracking-tight text-foreground md:text-2xl">
                    Command Center
                  </h3>
                  <ul className="mt-5 space-y-3 text-sm leading-relaxed text-muted">
                    <li>
                      An attention queue with governed recommendations. The product labels this on the screen, not as
                      a slogan beside it.
                    </li>
                    <li>
                      CRM Pipeline is a jump from this desk. The desk itself still holds warehouse, finance, and owner
                      views.
                    </li>
                    <li>
                      The client ROI board attributes recovered revenue, cost saved, time saved, and leads processed
                      from executed intents and SQL, not model estimates.
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
      </FluidMarketingSection>

      <FluidMarketingSection band={bandIndexForSection(4)} overlapTop stackBase>
        <section id="web-and-whatsapp" aria-labelledby="web-and-whatsapp-heading" className="scroll-mt-28 pt-8 md:pt-10">
          <div className="container mx-auto max-w-content px-4 sm:px-6">
            <div className="mb-8 max-w-2xl md:mb-10">
              <h2
                id="web-and-whatsapp-heading"
                className="text-[clamp(1.9rem,2.6vw,2.5rem)] font-semibold tracking-tight text-foreground"
              >
                Same attention queue, on web and WhatsApp
              </h2>
              <p className="mt-3 max-w-[65ch] text-sm leading-relaxed text-muted md:text-base">
                Owners do not always open a laptop first. The queue on this desk is also reachable from a verified
                WhatsApp number, with the same numbers, because both read the same posted records.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {CHANNEL_CARDS.map((card) => (
                <div key={card.title} className="rounded-xl border border-border bg-card px-6 py-7 md:px-8 md:py-8">
                  <h3 className="text-lg font-semibold tracking-tight text-foreground md:text-xl">{card.title}</h3>
                  <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-muted">
                    {card.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p className="mt-6 text-sm">
              <Link
                href="/whatsapp"
                className="font-semibold text-blue underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue/40"
              >
                Meet Zovi, the AI on WhatsApp →
              </Link>
            </p>
          </div>
        </section>
      </FluidMarketingSection>

      <FluidMarketingSection band={bandIndexForSection(1)} overlapTop stackBase>
        <article id="guide" className="scroll-mt-28 pt-8 md:pt-10" aria-label="How Command Center works">
          <div className="container mx-auto max-w-content px-4 sm:px-6">
            <div className="rounded-xl border border-border bg-card px-6 py-8 md:px-10 md:py-12">
              <div className="mx-auto max-w-[72ch] space-y-10">
                {COMMAND_CENTER_GUIDE.map((section) => (
                  <section key={section.h2}>
                    <h2 className="text-2xl font-semibold tracking-tight text-foreground md:text-3xl">{section.h2}</h2>
                    {section.paragraphs.map((para) => (
                      <p key={para.slice(0, 48)} className="mt-4 text-base leading-7 text-muted">
                        {para}
                      </p>
                    ))}
                    {section.bullets?.length ? (
                      <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-7 text-muted">
                        {section.bullets.map((b) => (
                          <li key={b.slice(0, 48)}>{b}</li>
                        ))}
                      </ul>
                    ) : null}
                  </section>
                ))}

                <nav aria-labelledby="cc-related-heading" className="rounded-xl border border-border bg-surface p-5 sm:p-6">
                  <h2 id="cc-related-heading" className="mb-4 text-lg font-semibold text-foreground">
                    Related pages
                  </h2>
                  <ul className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
                    {COMMAND_CENTER_RELATED.map((r) => (
                      <li key={r.href}>
                        <Link href={r.href} className="text-[15px] font-medium text-blue underline-offset-4 hover:underline">
                          {r.label} →
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>

                <section aria-labelledby="cc-faq-heading" className="space-y-6">
                  <h2 id="cc-faq-heading" className="text-2xl font-semibold tracking-tight text-foreground">
                    Frequently asked questions
                  </h2>
                  <FaqAccordion items={COMMAND_CENTER_FAQS} idPrefix="command-center" />
                </section>
              </div>
            </div>
          </div>
        </article>
      </FluidMarketingSection>

      <FluidMarketingSection band={bandIndexForSection(0)} overlapTop stackBase>
        <section className="pt-8 md:pt-10">
          <div className="container mx-auto max-w-content px-4 sm:px-6">
            <div className="relative overflow-hidden float-card px-5 py-10 text-center sm:px-6 md:px-10 md:py-12">
              <BackgroundComponents variant="editorial" intensity="subtle" />
              <div className="relative z-10">
                <h2 className="text-xl font-bold tracking-tight text-foreground md:text-2xl">
                  Walk this queue with your records
                </h2>
                <p className="mx-auto mt-3 max-w-lg text-sm text-muted md:text-base">
                  See Command Center on your SKUs, stages, and roles. Demo on posted work, not a slide.
                </p>
                <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
                  <Link href={EARLY_ACCESS_CTA_HREF} className="sm:inline-flex">
                    <Button variant="primary" size="lg" className="w-full sm:w-auto">
                      {EARLY_ACCESS_CTA_LABEL}
                    </Button>
                  </Link>
                  <Link href="/contact#demo" className="sm:inline-flex">
                    <Button variant="outline" size="lg" className="w-full sm:w-auto">
                      Talk to an expert
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </FluidMarketingSection>
    </div>
  );
}
