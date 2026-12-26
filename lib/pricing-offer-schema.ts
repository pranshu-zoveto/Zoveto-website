import { BUNDLES, FMCG_COSMETICS_PLAN, MODULES } from "@/lib/pricing-modules";
import { siteUrl } from "@/lib/site";

/** Public INR catalog used by visible pricing cards and JSON-LD Offer markup. */
export const PUBLIC_TRIAL_OFFER_NOTE = "15-day free trial. Prices exclude GST.";

export type MonthlyUnitPriceSpecification = {
  "@type": "UnitPriceSpecification";
  price: string;
  priceCurrency: "INR";
  unitText: "MONTH";
  unitCode: "MON";
  billingDuration: "P1M";
};

export type PublicPricingOffer = {
  "@type": "Offer";
  name: string;
  price: string;
  priceCurrency: "INR";
  url: string;
  description: string;
  priceSpecification: MonthlyUnitPriceSpecification;
};

function withTrialNote(lead: string): string {
  const trimmed = lead.trim();
  const sentence = /[.!?]$/.test(trimmed) ? trimmed : `${trimmed}.`;
  return `${sentence} ${PUBLIC_TRIAL_OFFER_NOTE}`;
}

function monthlyOffer(name: string, monthlyInr: number, description: string, url: string): PublicPricingOffer {
  const price = String(monthlyInr);
  return {
    "@type": "Offer",
    name,
    price,
    priceCurrency: "INR",
    url,
    description,
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      price,
      priceCurrency: "INR",
      unitText: "MONTH",
      unitCode: "MON",
      billingDuration: "P1M",
    },
  };
}

/**
 * Default public INR offers matching the monthly cards on / and /pricing:
 * modules, Operations Suite at ₹14,999, Business OS, and FMCG & Cosmetics.
 */
export function buildPublicPricingOffers(offerUrl = `${siteUrl()}/pricing`): PublicPricingOffer[] {
  const moduleOffers = MODULES.map((mod) =>
    monthlyOffer(mod.name, mod.monthlyPrice, withTrialNote(mod.tagline), offerUrl),
  );
  const bundleOffers = BUNDLES.map((bundle) =>
    monthlyOffer(bundle.name, bundle.monthlyPrice, withTrialNote(bundle.tagline), offerUrl),
  );
  const fmcg = monthlyOffer(
    FMCG_COSMETICS_PLAN.name,
    FMCG_COSMETICS_PLAN.offer.monthly,
    withTrialNote(FMCG_COSMETICS_PLAN.tagline),
    offerUrl,
  );
  return [...moduleOffers, ...bundleOffers, fmcg];
}

export function publicOfferPriceRange(offers: readonly PublicPricingOffer[]): { lowPrice: string; highPrice: string } {
  const prices = offers.map((offer) => Number(offer.price));
  return {
    lowPrice: String(Math.min(...prices)),
    highPrice: String(Math.max(...prices)),
  };
}
