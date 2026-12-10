"use client";

import { useCallback, useEffect, useState } from "react";
import type { PricingCurrency } from "@/lib/pricing-modules";
import { trackMarketingEvent } from "@/lib/tracking";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "zoveto_pricing_currency";
const EVENT = "zoveto:pricing-currency";

/** Shared INR/USD choice across the homepage and /pricing (defaults to INR; remembered per browser). */
export function usePricingCurrency(): [PricingCurrency, (c: PricingCurrency, source?: string) => void] {
  const [currency, setCurrencyState] = useState<PricingCurrency>("inr");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "usd" || saved === "inr") setCurrencyState(saved);
    } catch {
      /* storage unavailable: keep INR */
    }
    const onChange = (e: Event) => {
      const next = (e as CustomEvent<PricingCurrency>).detail;
      if (next === "usd" || next === "inr") setCurrencyState(next);
    };
    window.addEventListener(EVENT, onChange);
    return () => window.removeEventListener(EVENT, onChange);
  }, []);

  const setCurrency = useCallback((next: PricingCurrency, source = "pricing") => {
    setCurrencyState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* ignore */
    }
    window.dispatchEvent(new CustomEvent(EVENT, { detail: next }));
    // Market analysis: how many visitors want USD pricing, and from which page.
    trackMarketingEvent("pricing_currency_toggle", { currency: next, source });
  }, []);

  return [currency, setCurrency];
}

type CurrencyToggleProps = {
  currency: PricingCurrency;
  onChange: (c: PricingCurrency) => void;
  className?: string;
};

export function CurrencyToggle({ currency, onChange, className }: CurrencyToggleProps) {
  const options: { id: PricingCurrency; label: string }[] = [
    { id: "inr", label: "₹ INR" },
    { id: "usd", label: "$ USD" },
  ];
  return (
    <div
      role="radiogroup"
      aria-label="Show prices in"
      className={cn("inline-flex rounded-full border border-border bg-white p-1", className)}
    >
      {options.map((o) => {
        const active = currency === o.id;
        return (
          <button
            key={o.id}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(o.id)}
            className={cn(
              "min-h-[36px] rounded-full px-4 text-sm font-semibold transition-colors",
              active ? "bg-foreground text-white" : "text-muted hover:text-foreground",
            )}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
