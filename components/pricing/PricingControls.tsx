"use client";

import { useCallback, useEffect, useState, type ReactNode } from "react";
import {
  PRICING_INDUSTRIES,
  formatAmount,
  offerPrice,
  type BillingCycle,
  type PlanOffer,
  type PricingCurrency,
  type PricingIndustry,
} from "@/lib/pricing-modules";
import { trackMarketingEvent } from "@/lib/tracking";
import { cn } from "@/lib/utils";

/** A pricing choice shared between the homepage and /pricing, remembered per browser. */
function useSharedChoice<T extends string>(
  storageKey: string,
  eventName: string,
  fallback: T,
  allowed: readonly T[],
  trackAs: "pricing_industry_toggle" | "pricing_cycle_toggle",
): [T, (next: T, source?: string) => void] {
  const [value, setValue] = useState<T>(fallback);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(storageKey) as T | null;
      if (saved && allowed.includes(saved)) setValue(saved);
    } catch {
      /* storage unavailable: keep the default */
    }
    const onChange = (e: Event) => {
      const next = (e as CustomEvent<T>).detail;
      if (allowed.includes(next)) setValue(next);
    };
    window.addEventListener(eventName, onChange);
    return () => window.removeEventListener(eventName, onChange);
    // allowed is a module-level constant
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [storageKey, eventName]);

  const set = useCallback(
    (next: T, source = "pricing") => {
      setValue(next);
      try {
        window.localStorage.setItem(storageKey, next);
      } catch {
        /* ignore */
      }
      window.dispatchEvent(new CustomEvent(eventName, { detail: next }));
      trackMarketingEvent(trackAs, { value: next, source });
    },
    [storageKey, eventName, trackAs],
  );

  return [value, set];
}

const INDUSTRY_IDS = PRICING_INDUSTRIES.map((i) => i.id);
const CYCLES: readonly BillingCycle[] = ["monthly", "yearly"];

/** Traders (default) or FMCG & Cosmetics. */
export function usePricingIndustry() {
  return useSharedChoice<PricingIndustry>(
    "zoveto_pricing_industry",
    "zoveto:pricing-industry",
    "traders",
    INDUSTRY_IDS,
    "pricing_industry_toggle",
  );
}

/** Monthly (default) or yearly billing. */
export function useBillingCycle() {
  return useSharedChoice<BillingCycle>("zoveto_pricing_cycle", "zoveto:pricing-cycle", "monthly", CYCLES, "pricing_cycle_toggle");
}

type SegmentOption<T extends string> = { id: T; label: ReactNode; ariaLabel?: string };

function Segmented<T extends string>({
  value,
  options,
  onChange,
  label,
  size = "md",
  className,
}: {
  value: T;
  options: readonly SegmentOption<T>[];
  onChange: (next: T) => void;
  label: string;
  size?: "md" | "lg";
  className?: string;
}) {
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={cn("inline-flex max-w-full rounded-full border border-border bg-white p-1", className)}
    >
      {options.map((o) => {
        const active = value === o.id;
        return (
          <button
            key={o.id}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={o.ariaLabel}
            onClick={() => onChange(o.id)}
            className={cn(
              "inline-flex min-w-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full font-semibold transition-colors duration-200",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue/40",
              size === "lg" ? "min-h-[44px] px-4 text-[14px] sm:px-5 sm:text-[15px]" : "min-h-[36px] px-4 text-sm",
              active
                ? size === "lg"
                  ? "bg-blue text-white shadow-sm"
                  : "bg-foreground text-white"
                : "text-muted hover:text-foreground",
            )}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

export function IndustryToggle({
  industry,
  onChange,
  className,
}: {
  industry: PricingIndustry;
  onChange: (next: PricingIndustry) => void;
  className?: string;
}) {
  return (
    <Segmented
      label="Pricing for industry"
      value={industry}
      onChange={onChange}
      size="lg"
      className={className}
      options={PRICING_INDUSTRIES.map((i) => ({ id: i.id, label: i.short, ariaLabel: i.label }))}
    />
  );
}

export function BillingCycleToggle({
  cycle,
  onChange,
  className,
}: {
  cycle: BillingCycle;
  onChange: (next: BillingCycle) => void;
  className?: string;
}) {
  return (
    <Segmented
      label="Billing period"
      value={cycle}
      onChange={onChange}
      className={className}
      options={[
        { id: "monthly", label: "Monthly" },
        {
          id: "yearly",
          label: (
            <>
              Yearly
              <span
                className={cn(
                  "rounded-full px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide",
                  cycle === "yearly" ? "bg-white/20 text-white" : "bg-[var(--blue-dim)] text-blue",
                )}
              >
                2 months free
              </span>
            </>
          ),
          ariaLabel: "Yearly, 2 months free",
        },
      ]}
    />
  );
}

/** Struck-through list price, the discounted price, and yearly maths underneath. */
export function OfferPriceBlock({
  offer,
  cycle,
  currency,
  align = "left",
  size = "md",
}: {
  offer: PlanOffer;
  cycle: BillingCycle;
  currency: PricingCurrency;
  align?: "left" | "right";
  size?: "md" | "lg";
}) {
  const p = offerPrice(offer, cycle, currency);
  const per = cycle === "yearly" ? "/yr" : "/mo";
  const tax = currency === "usd" ? "excl. local taxes" : "excl. GST";
  const off = p.list ? Math.round((1 - p.amount / p.list) * 100) : 0;

  return (
    <div className={cn("min-w-0", align === "right" && "lg:text-right")}>
      {p.list ? (
        <p className={cn("flex flex-wrap items-center gap-2", align === "right" && "lg:justify-end")}>
          <span className="font-mono-geist text-[15px] font-medium tabular-nums text-muted line-through decoration-muted/70">
            {formatAmount(p.list, currency)}
          </span>
          <span className="rounded-full bg-[#e8f7ee] px-2 py-0.5 text-[11px] font-bold text-[#11824b]">{off}% off</span>
        </p>
      ) : null}
      <p
        className={cn(
          "mt-1 flex flex-wrap items-baseline font-mono-geist font-bold leading-none tabular-nums tracking-tight text-foreground",
          align === "right" && "lg:justify-end",
          size === "lg" ? "text-[2.25rem] sm:text-[2.5rem]" : "text-[2rem]",
        )}
      >
        <span className="whitespace-nowrap">{formatAmount(p.amount, currency)}</span>
        <span className="ml-1 whitespace-nowrap font-sans text-[15px] font-medium tracking-normal text-muted">{per}</span>
      </p>
      <p className="mt-1.5 text-[13px] text-muted">
        {cycle === "yearly" && p.perMonthEquivalent
          ? `${formatAmount(p.perMonthEquivalent, currency)}/mo billed yearly, ${tax}`
          : `Billed monthly, ${tax}`}
      </p>
      {cycle === "yearly" && p.yearlySaving > 0 ? (
        <p className="mt-1 text-[13px] font-semibold text-[#11824b]">
          You save {formatAmount(p.yearlySaving, currency)} a year vs monthly
        </p>
      ) : null}
    </div>
  );
}
