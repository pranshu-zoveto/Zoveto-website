"use client";

import Link from "next/link";
import { buttonVariants } from "@/components/ui/Button";
import {
  BUNDLES,
  MODULES,
  bundleSavings,
  formatListPrice,
  type BillingCycle,
  type PricingBundleId,
  type PricingCurrency,
} from "@/lib/pricing-modules";
import { OfferPriceBlock } from "@/components/pricing/PricingControls";
import { cn } from "@/lib/utils";

type PricingSuiteBannerProps = {
  className?: string;
  bundleId?: PricingBundleId;
  /** Featured = tinted recommended stack. Quiet = sibling bundle under it. */
  variant?: "featured" | "quiet";
  currency?: PricingCurrency;
  cycle?: BillingCycle;
};

export function PricingSuiteBanner({
  className,
  bundleId = "operations-suite",
  variant,
  currency = "inr",
  cycle = "monthly",
}: PricingSuiteBannerProps) {
  const bundle = BUNDLES.find((b) => b.id === bundleId);
  if (!bundle) return null;

  const featured = variant === "featured" || (variant == null && bundleId === "operations-suite");
  const chips = bundle.moduleIds.map((id) => MODULES.find((m) => m.id === id)?.name ?? id);
  const savings = bundleSavings(bundle, currency);
  const titleId = `${bundle.id}-title`;

  return (
    <article
      aria-labelledby={titleId}
      className={cn(
        "grid gap-6 rounded-xl p-6 sm:p-7 lg:grid-cols-[minmax(0,1.35fr)_auto_auto] lg:items-center lg:gap-10 lg:p-8",
        featured
          ? "border border-[var(--blue-border)] bg-[var(--blue-dim)]"
          : "border border-border bg-card",
        className,
      )}
    >
      <div className="min-w-0">
        <h3 id={titleId} className="text-2xl font-bold tracking-tight text-foreground md:text-[1.75rem]">
          {bundle.name}
        </h3>
        <ul className="mt-3 flex flex-wrap gap-2" aria-label="Included modules">
          {chips.map((chip) => (
            <li
              key={chip}
              className={cn(
                "rounded-md border bg-card px-2.5 py-1 text-xs font-semibold tracking-wide",
                featured
                  ? "border-[var(--blue-border)] text-blue"
                  : "border-border text-muted",
              )}
            >
              {chip}
            </li>
          ))}
        </ul>
        <p className="mt-3 max-w-[46ch] text-sm leading-relaxed text-muted">{bundle.tagline}</p>
      </div>

      {bundle.offer ? (
        <div className="min-w-0">
          <OfferPriceBlock offer={bundle.offer} cycle={cycle} currency={currency} align="right" size="lg" />
          <p className="mt-2 text-sm font-medium text-blue lg:text-right">Unlimited users · Full Zovi</p>
        </div>
      ) : (
      <div className="lg:text-right">
        <p className="font-mono-geist text-4xl font-bold tabular-nums tracking-tight text-foreground sm:text-5xl">
          {formatListPrice(bundle.monthlyPrice, bundle.usdMonthlyPrice, currency)}
        </p>
        <p className="mt-1 text-sm text-muted">
          /mo{cycle === "yearly" ? ", billed monthly," : ""} {currency === "usd" ? "excl. local taxes" : "excl. GST"}
        </p>
        {savings > 0 ? (
          <p className="mt-2 text-sm font-medium text-blue">
            Save {formatListPrice(savings, savings, currency)}/mo vs separate modules
          </p>
        ) : null}
      </div>
      )}

      <div className="lg:justify-self-end">
        <Link
          href={currency === "usd" ? `/contact?intent=usd-pricing&slug=${bundle.id}` : bundle.ctaHref}
          className={cn(
            buttonVariants({ variant: featured ? "primary" : "blue-outline", size: "lg" }),
            "h-12 w-full min-w-[13.5rem] lg:w-auto",
          )}
        >
          {currency === "usd" ? "Talk to sales" : "Start 15-day free trial"}
        </Link>
      </div>
    </article>
  );
}

/** Operations Suite, then Business OS. Two SKUs, stacked. Not a subtitle on the first. */
export function PricingBundleStack({
  className,
  currency = "inr",
  cycle = "monthly",
}: {
  className?: string;
  currency?: PricingCurrency;
  cycle?: BillingCycle;
}) {
  return (
    <div className={cn("flex flex-col gap-4", className)}>
      <PricingSuiteBanner bundleId="operations-suite" variant="featured" currency={currency} cycle={cycle} />
      <PricingSuiteBanner bundleId="business-os" variant="quiet" currency={currency} cycle={cycle} />
    </div>
  );
}
