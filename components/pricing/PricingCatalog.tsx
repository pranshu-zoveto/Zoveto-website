"use client";

import { PricingBundleStack } from "@/components/pricing/PricingSuiteBanner";
import { PricingQuietOffers } from "@/components/pricing/PricingQuietOffers";
import { PricingModuleGrid } from "@/components/pricing/PricingModuleGrid";
import { CurrencyToggle, usePricingCurrency } from "@/components/pricing/CurrencyToggle";

type PricingCatalogProps = {
  /** Extra line above the five cards (used on /pricing). */
  modulesLabel?: string;
  showQuietOffers?: boolean;
};

export function PricingCatalog({ modulesLabel, showQuietOffers = false }: PricingCatalogProps) {
  const [currency, setCurrency] = usePricingCurrency();
  return (
    <div className="flex flex-col gap-8 md:gap-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted">
          {currency === "usd" ? "International pricing in USD, per month." : "Prices in INR per month, excl. GST."}
        </p>
        <CurrencyToggle currency={currency} onChange={(c) => setCurrency(c, "pricing_page")} />
      </div>
      <PricingBundleStack currency={currency} />

      <div>
        {modulesLabel ? (
          <p className="mb-4 text-sm font-medium text-foreground md:mb-5">{modulesLabel}</p>
        ) : null}
        <PricingModuleGrid currency={currency} />
      </div>

      {showQuietOffers ? <PricingQuietOffers /> : null}
    </div>
  );
}
