"use client";

import Link from "next/link";
import { Check } from "lucide-react";
import { HOME_CONTAINER } from "@/lib/home-layout";
import { BUNDLES, MODULES, formatListPrice, type PricingCurrency } from "@/lib/pricing-modules";
import { CurrencyToggle, usePricingCurrency } from "@/components/pricing/CurrencyToggle";
import { cn } from "@/lib/utils";

const START_STEPS = [
  { title: "Fit check with a founder", body: "20 minutes on one real workflow. We say so if Zoveto is not the right fit." },
  { title: "Go live on one workflow", body: "Load items, customers and stock, then run order to dispatch to invoice." },
  { title: "Add the rest as you grow", body: "Turn on more modules or Zovi when ready. Same record, no second migration." },
] as const;

const ops = BUNDLES.find((b) => b.id === "operations-suite")!;
const os = BUNDLES.find((b) => b.id === "business-os")!;

function price(inr: number, usd: number, c: PricingCurrency) {
  return formatListPrice(inr, usd, c);
}

function ctaFor(c: PricingCurrency, slug: string, trialHref: string) {
  return c === "usd"
    ? { href: `/contact?intent=usd-pricing&slug=${slug}`, label: "Talk to sales" }
    : { href: trialHref, label: "Start 15-day free trial" };
}

/** Compact homepage pricing: single modules, Operations Suite, Business OS, with an INR/USD switch. */
export function HomePricing() {
  const [currency, setCurrency] = usePricingCurrency();
  const taxNote = currency === "usd" ? "/mo, excl. local taxes" : "/mo, excl. GST";
  const minModule = Math.min(...MODULES.map((m) => (currency === "usd" ? m.usdMonthlyPrice : m.monthlyPrice)));

  const cards = [
    {
      id: "modules",
      name: "Single module",
      blurb: "Start with the one that hurts most. Add more on the same record.",
      priceLabel: price(minModule, minModule, currency),
      pricePrefix: "from",
      featured: false,
      body: (
        <ul className="mt-5 space-y-2.5">
          {MODULES.map((m) => (
            <li key={m.id} className="flex items-baseline justify-between gap-3 text-[14px]">
              <span className="min-w-0 text-foreground">
                {m.name} <span className="text-muted">· {m.tagline}</span>
              </span>
              <span className="shrink-0 font-mono-geist font-semibold tabular-nums text-foreground">
                {price(m.monthlyPrice, m.usdMonthlyPrice, currency)}
              </span>
            </li>
          ))}
        </ul>
      ),
      cta: { href: "/pricing", label: "Compare modules" },
    },
    {
      id: ops.id,
      name: ops.name,
      blurb: "The core stack for distributors and manufacturers.",
      priceLabel: price(ops.monthlyPrice, ops.usdMonthlyPrice, currency),
      featured: false,
      badge: "Most popular",
      body: <Highlights items={ops.highlights} />,
      cta: ctaFor(currency, ops.id, ops.ctaHref),
    },
    {
      id: os.id,
      name: os.name,
      blurb: "Everything in Zoveto. One price for the whole company.",
      priceLabel: price(os.monthlyPrice, os.usdMonthlyPrice, currency),
      featured: true,
      badge: "Everything included",
      body: <Highlights items={os.highlights} />,
      cta: ctaFor(currency, os.id, os.ctaHref),
    },
  ];

  return (
    <section id="pricing" aria-labelledby="pricing-heading" className="relative scroll-mt-24 py-14 md:py-16">
      <div className={HOME_CONTAINER}>
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">Pricing</p>
            <h2
              id="pricing-heading"
              className="text-balance text-[clamp(1.875rem,6.5vw,2.5rem)] font-semibold leading-[1.12] tracking-tight text-foreground"
            >
              Simple monthly pricing.
            </h2>
            <p className="mt-3 max-w-[56ch] text-base leading-relaxed text-muted">
              Start small with a 15-day free trial and founder-led onboarding. Go live one workflow at a time.
            </p>
          </div>
          <CurrencyToggle currency={currency} onChange={(c) => setCurrency(c, "homepage")} className="self-start sm:self-auto" />
        </div>

        <div className="mt-8 grid gap-4 lg:mt-10 lg:grid-cols-3">
          {cards.map((c) => (
            <article
              key={c.id}
              aria-labelledby={`home-plan-${c.id}`}
              className={cn(
                "relative flex min-w-0 flex-col rounded-2xl border p-6",
                c.featured ? "border-blue bg-[var(--blue-dim)] shadow-sm" : "border-border bg-white",
              )}
            >
              <div className="flex items-center justify-between gap-3">
                <h3 id={`home-plan-${c.id}`} className="text-[18px] font-semibold tracking-tight text-foreground">
                  {c.name}
                </h3>
                {c.badge ? (
                  <span
                    className={cn(
                      "rounded-full px-2.5 py-1 text-[11px] font-semibold",
                      c.featured ? "bg-blue text-white" : "border border-border text-muted",
                    )}
                  >
                    {c.badge}
                  </span>
                ) : null}
              </div>
              <p className="mt-1.5 text-[14px] leading-snug text-muted">{c.blurb}</p>
              <p className="mt-5 flex items-baseline gap-2 font-mono-geist text-[2rem] font-bold leading-none tabular-nums tracking-tight text-foreground">
                {"pricePrefix" in c && c.pricePrefix ? (
                  <span className="font-sans text-[14px] font-medium tracking-normal text-muted">{c.pricePrefix}</span>
                ) : null}
                {c.priceLabel}
              </p>
              <p className="mt-1.5 text-[13px] text-muted">{taxNote}</p>
              <div className="flex-1">{c.body}</div>
              <Link
                href={c.cta.href}
                className={cn(
                  "mt-6 inline-flex min-h-[48px] items-center justify-center rounded-xl px-5 text-[15px] font-semibold transition",
                  c.featured
                    ? "bg-blue text-white hover:bg-blue/90"
                    : "border border-border bg-white text-foreground hover:bg-surface",
                )}
              >
                {c.cta.label}
              </Link>
            </article>
          ))}
        </div>

        <ol aria-label="How to start" className="mt-8 grid gap-4 border-t border-border pt-6 md:grid-cols-3 md:gap-6">
          {START_STEPS.map((s, i) => (
            <li key={s.title} className="min-w-0">
              <p className="text-[15px] font-semibold text-foreground">
                <span className="mr-2 font-mono-geist text-xs text-blue">0{i + 1}</span>
                {s.title}
              </p>
              <p className="mt-1 text-[14px] leading-snug text-muted">{s.body}</p>
            </li>
          ))}
        </ol>

        <p className="mt-6 text-[13px] text-muted">
          {currency === "usd"
            ? "USD pricing is for customers outside India; our team confirms billing on a call."
            : "Prices per month, excluding 18% GST. GST invoice on every payment."}{" "}
          <Link href="/pricing" className="font-medium text-blue underline-offset-2 hover:underline">
            Full pricing details
          </Link>
        </p>
      </div>
    </section>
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
