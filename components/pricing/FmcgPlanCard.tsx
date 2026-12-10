"use client";

import Link from "next/link";
import { Check } from "lucide-react";
import { FMCG_COSMETICS_PLAN, type BillingCycle, type PricingCurrency } from "@/lib/pricing-modules";
import { OfferPriceBlock } from "@/components/pricing/PricingControls";

/** The single FMCG & Cosmetics plan: everything included, monthly or yearly. */
export function FmcgPlanCard({
  currency,
  cycle,
  idPrefix,
}: {
  currency: PricingCurrency;
  cycle: BillingCycle;
  idPrefix: string;
}) {
  const plan = FMCG_COSMETICS_PLAN;
  const cta =
    currency === "usd"
      ? { href: `/contact?intent=usd-pricing&slug=${plan.id}`, label: "Talk to sales" }
      : { href: plan.ctaHref, label: "Start 15-day free trial" };
  const titleId = `${idPrefix}-plan-fmcg`;
  return (
    <article
      aria-labelledby={titleId}
      className="grid gap-8 rounded-2xl border border-blue bg-[var(--blue-dim)] p-6 shadow-sm sm:p-8 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-12"
    >
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-3">
          <h3 id={titleId} className="text-[22px] font-semibold tracking-tight text-foreground">
            {plan.name}
          </h3>
          <span className="rounded-full bg-blue px-2.5 py-1 text-[11px] font-semibold text-white">One plan, everything included</span>
        </div>
        <p className="mt-2 max-w-[60ch] text-[15px] leading-relaxed text-muted">{plan.tagline}</p>
        <ul className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2">
          {plan.highlights.map((h) => (
            <li key={h} className="flex items-start gap-2 text-[14px] leading-snug text-foreground">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue" strokeWidth={2.5} aria-hidden />
              <span>{h}</span>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-[13px]">
          <Link href="/industries/cosmetics-fmcg" className="font-medium text-blue underline-offset-2 hover:underline">
            See how it runs a cosmetics plant →
          </Link>
        </p>
      </div>

      <div className="flex min-w-0 flex-col justify-between gap-6 rounded-xl border border-[var(--blue-border)] bg-white p-6">
        <OfferPriceBlock offer={plan.offer} cycle={cycle} currency={currency} size="lg" />
        <div>
          <Link
            href={cta.href}
            className="inline-flex min-h-[48px] w-full items-center justify-center rounded-xl bg-blue px-5 text-[15px] font-semibold text-white transition hover:bg-blue/90"
          >
            {cta.label}
          </Link>
          <p className="mt-2.5 text-center text-[12px] text-muted">No per-user fees · Founder-led onboarding</p>
        </div>
      </div>
    </article>
  );
}
