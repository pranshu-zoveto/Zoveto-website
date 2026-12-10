"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { Check } from "lucide-react";
import { HOME_CONTAINER } from "@/lib/home-layout";
import {
  BUNDLES,
  MODULES,
  formatListPrice,
  type BillingCycle,
  type PricingCurrency,
} from "@/lib/pricing-modules";
import { CurrencyToggle, usePricingCurrency } from "@/components/pricing/CurrencyToggle";
import {
  BillingCycleToggle,
  IndustryToggle,
  OfferPriceBlock,
  useBillingCycle,
  usePricingIndustry,
} from "@/components/pricing/PricingControls";
import { FmcgPlanCard } from "@/components/pricing/FmcgPlanCard";
import { cn } from "@/lib/utils";

const START_STEPS = [
  { title: "Fit check with a founder", body: "20 minutes on one real workflow. We say so if Zoveto is not the right fit." },
  { title: "Go live on one workflow", body: "Load items, customers and stock, then run order to dispatch to invoice." },
  { title: "Add the rest as you grow", body: "Turn on more modules or Zovi when ready. Same record, no second migration." },
] as const;

const ops = BUNDLES.find((b) => b.id === "operations-suite")!;
const os = BUNDLES.find((b) => b.id === "business-os")!;

function ctaFor(c: PricingCurrency, slug: string, trialHref: string) {
  return c === "usd"
    ? { href: `/contact?intent=usd-pricing&slug=${slug}`, label: "Talk to sales" }
    : { href: trialHref, label: "Start 15-day free trial" };
}

/** Homepage pricing: industry switch (Traders / FMCG & Cosmetics), monthly/yearly, INR/USD. */
export function HomePricing() {
  const [currency, setCurrency] = usePricingCurrency();
  const [industry, setIndustry] = usePricingIndustry();
  const [cycle, setCycle] = useBillingCycle();

  return (
    <section id="pricing" aria-labelledby="pricing-heading" className="relative scroll-mt-24 py-14 md:py-16">
      <div className={HOME_CONTAINER}>
        <div className="min-w-0">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">Pricing</p>
          <h2
            id="pricing-heading"
            className="text-balance text-[clamp(1.875rem,6.5vw,2.5rem)] font-semibold leading-[1.12] tracking-tight text-foreground"
          >
            Simple pricing for your industry.
          </h2>
          <p className="mt-3 max-w-[58ch] text-base leading-relaxed text-muted">
            Pick your industry to see your price. Every plan starts with a 15-day free trial and founder-led onboarding.
          </p>
        </div>

        <div className="mt-7 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <IndustryToggle industry={industry} onChange={(i) => setIndustry(i, "homepage")} className="self-start" />
          <div className="flex flex-wrap items-center gap-2">
            <BillingCycleToggle cycle={cycle} onChange={(c) => setCycle(c, "homepage")} />
            <CurrencyToggle currency={currency} onChange={(c) => setCurrency(c, "homepage")} />
          </div>
        </div>

        <div className="mt-6" aria-live="polite">
          {industry === "fmcg-cosmetics" ? (
            <FmcgPlanCard currency={currency} cycle={cycle} idPrefix="home" />
          ) : (
            <TraderCards currency={currency} cycle={cycle} />
          )}
        </div>

        <ol aria-label="How to start" className="mt-8 grid gap-4 border-t border-border pt-6 md:grid-cols-3 md:gap-6">
          {START_STEPS.map((s, i) => (
            <li key={s.title} className="min-w-0">
              <p className="text-[15px] font-semibold text-foreground">
                <span className="mr-2 inline-flex h-5 w-5 items-center justify-center rounded-full bg-[var(--blue-dim)] text-[11px] font-semibold text-blue">{i + 1}</span>
                {s.title}
              </p>
              <p className="mt-1 text-[14px] leading-snug text-muted">{s.body}</p>
            </li>
          ))}
        </ol>

        <p className="mt-6 text-[13px] text-muted">
          {currency === "usd"
            ? "USD pricing is for customers outside India; our team confirms billing on a call."
            : "Prices exclude 18% GST. GST invoice on every payment."}{" "}
          <Link href="/pricing" className="font-medium text-blue underline-offset-2 hover:underline">
            Full pricing details
          </Link>
        </p>
      </div>
    </section>
  );
}

function TraderCards({ currency, cycle }: { currency: PricingCurrency; cycle: BillingCycle }) {
  const minModule = Math.min(...MODULES.map((m) => (currency === "usd" ? m.usdMonthlyPrice : m.monthlyPrice)));
  const tax = currency === "usd" ? "excl. local taxes" : "excl. GST";
  // Line the big numbers up with the struck-through price row on Business OS.
  const padTop = currency === "inr";
  const monthlyOnlyNote = cycle === "yearly" ? `/mo, billed monthly, ${tax}` : `/mo, ${tax}`;

  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <PlanCard
        id="modules"
        name="Single module"
        blurb="Start with the one that hurts most. Add more on the same record."
        price={
          <SimplePrice prefix="from" label={formatListPrice(minModule, minModule, currency)} note={monthlyOnlyNote} padTop={padTop} />
        }
        body={
          <ul className="mt-5 space-y-2.5">
            {MODULES.map((m) => (
              <li key={m.id} className="flex items-baseline justify-between gap-3 text-[14px]">
                <span className="min-w-0 text-foreground">
                  {m.name} <span className="text-muted">· {m.tagline}</span>
                </span>
                <span className="shrink-0 font-sans font-semibold tabular-nums text-foreground">
                  {formatListPrice(m.monthlyPrice, m.usdMonthlyPrice, currency)}
                </span>
              </li>
            ))}
          </ul>
        }
        cta={{ href: "/pricing", label: "Compare modules" }}
      />
      <PlanCard
        id={ops.id}
        name={ops.name}
        badge="Most popular"
        blurb="The core stack for traders and distributors."
        price={<SimplePrice label={formatListPrice(ops.monthlyPrice, ops.usdMonthlyPrice, currency)} note={monthlyOnlyNote} padTop={padTop} />}
        body={<Highlights items={ops.highlights} />}
        cta={ctaFor(currency, ops.id, ops.ctaHref)}
      />
      <PlanCard
        id={os.id}
        name={os.name}
        badge="Everything included"
        featured
        blurb="Everything in Zoveto. One price for the whole company."
        price={<OfferPriceBlock offer={os.offer!} cycle={cycle} currency={currency} />}
        body={<Highlights items={os.highlights} />}
        cta={ctaFor(currency, os.id, os.ctaHref)}
      />
    </div>
  );
}

function PlanCard({
  id,
  name,
  blurb,
  badge,
  featured = false,
  price,
  body,
  cta,
}: {
  id: string;
  name: string;
  blurb: string;
  badge?: string;
  featured?: boolean;
  price: ReactNode;
  body: ReactNode;
  cta: { href: string; label: string };
}) {
  return (
    <article
      aria-labelledby={`home-plan-${id}`}
      className={cn(
        "relative flex min-w-0 flex-col rounded-2xl border p-6",
        featured ? "border-blue bg-[var(--blue-dim)] shadow-sm" : "border-border bg-white",
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <h3 id={`home-plan-${id}`} className="text-[18px] font-semibold tracking-tight text-foreground">
          {name}
        </h3>
        {badge ? (
          <span
            className={cn(
              "shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold",
              featured ? "bg-blue text-white" : "border border-border text-muted",
            )}
          >
            {badge}
          </span>
        ) : null}
      </div>
      <p className="mt-1.5 text-[14px] leading-snug text-muted">{blurb}</p>
      <div className="mt-5 min-h-[104px]">{price}</div>
      <div className="flex-1">{body}</div>
      <Link
        href={cta.href}
        className={cn(
          "mt-6 inline-flex min-h-[48px] items-center justify-center rounded-xl px-5 text-[15px] font-semibold transition",
          featured ? "bg-blue text-white hover:bg-blue/90" : "border border-border bg-white text-foreground hover:bg-surface",
        )}
      >
        {cta.label}
      </Link>
    </article>
  );
}

function SimplePrice({ label, note, prefix, padTop }: { label: string; note: string; prefix?: string; padTop: boolean }) {
  return (
    <div>
      <p
        className={cn(
          "flex items-baseline gap-2 font-sans text-[2rem] font-bold leading-none tabular-nums tracking-tight text-foreground",
          padTop && "pt-[26px]",
        )}
      >
        {prefix ? <span className="font-sans text-[14px] font-medium tracking-normal text-muted">{prefix}</span> : null}
        {label}
      </p>
      <p className="mt-1.5 text-[13px] text-muted">{note}</p>
    </div>
  );
}

function Highlights({ items }: { items: readonly string[] }) {
  return (
    <ul className="mt-5 space-y-2.5">
      {items.map((h) => (
        <li key={h} className="flex items-start gap-2 text-[14px] leading-snug text-foreground">
          <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue" strokeWidth={2.5} aria-hidden />
          <span>{h}</span>
        </li>
      ))}
    </ul>
  );
}

export default HomePricing;
