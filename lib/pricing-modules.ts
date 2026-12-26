import type { BillingCycle } from "@/lib/pricing-display";

/** Modular pricing data — 5 independently purchasable modules + 2 bundles. */

export type PricingModuleId = "wms" | "crm" | "erp" | "hrms" | "intelligence";

export type PricingModule = {
  id: PricingModuleId;
  name: string;
  tagline: string;
  monthlyPrice: number;
  /** International list price (USD/month, excl. local taxes). Not a conversion: priced for markets outside India. */
  usdMonthlyPrice: number;
  features: readonly string[];
  accentColor: "blue" | "teal";
};

/** Launch-offer terms for a plan: list price, discounted price, per month and per year (INR, excl. GST). */
export type PlanOffer = {
  listMonthly: number;
  monthly: number;
  listYearly: number;
  yearly: number;
  /** International (USD) prices, excl. local taxes. Yearly follows the INR rule: 10x monthly (2 months free). */
  usdMonthly: number;
  usdYearly: number;
};

/** Business OS and the FMCG & Cosmetics plan share these terms. */
export const FLAGSHIP_OFFER: PlanOffer = {
  listMonthly: 50000,
  monthly: 45000,
  listYearly: 500000,
  yearly: 450000,
  usdMonthly: 1199,
  usdYearly: 11990,
};

export type PricingBundleId = "operations-suite" | "business-os";

export type PricingBundle = {
  id: PricingBundleId;
  name: string;
  tagline: string;
  moduleLabel: string;
  monthlyPrice: number;
  usdMonthlyPrice: number;
  moduleIds: readonly PricingModuleId[];
  /** Short "what you get" lines shown on bundle cards. */
  highlights: readonly string[];
  savingsVsSeparate: number;
  /** Optional discount and yearly terms (shown as "list price struck through, then the price you pay"). */
  offer?: PlanOffer;
  popular: boolean;
  ctaHref: string;
  ctaLabel: string;
};

// Individual module prices (monthly, INR, excl. GST)
export const MODULES: readonly PricingModule[] = [
  {
    id: "wms",
    name: "WMS",
    tagline: "Warehouse Management",
    monthlyPrice: 7999,
    usdMonthlyPrice: 249,
    accentColor: "teal",
    features: [
      "Barcode & QR scanning",
      "Pick-pack-ship automation",
      "Multi-bin locations",
      "Stock movements & GRN",
      "Zero dispatch errors",
    ],
  },
  {
    id: "crm",
    name: "CRM",
    tagline: "Sales & Customer Management",
    monthlyPrice: 6999,
    usdMonthlyPrice: 199,
    accentColor: "blue",
    features: [
      "Lead to invoice in one flow",
      "Pipeline board & reminders",
      "WhatsApp & email follow-ups",
      "Rep performance dashboard",
      "Activity logs & notes",
    ],
  },
  {
    id: "erp",
    name: "ERP",
    tagline: "Inventory, Orders & Finance",
    monthlyPrice: 9999,
    usdMonthlyPrice: 299,
    accentColor: "teal",
    features: [
      "Multi-site inventory",
      "Purchase & sales orders",
      "GST-ready invoicing",
      "P&L, cash & dues live",
      "GSTR-ready data export",
    ],
  },
  {
    id: "hrms",
    name: "HRMS",
    tagline: "HR & Payroll",
    monthlyPrice: 5999,
    usdMonthlyPrice: 149,
    accentColor: "blue",
    features: [
      "App attendance & leave",
      "PF / ESI / TDS auto-calc",
      "One-click payslips",
      "Payroll compliance reports",
      "Employee document store",
    ],
  },
  {
    id: "intelligence",
    name: "Intelligence",
    tagline: "Owner WhatsApp & exception queues",
    monthlyPrice: 5999,
    usdMonthlyPrice: 149,
    accentColor: "teal",
    features: [
      "Zovi: AI on WhatsApp for verified owners",
      "Daily Hustle List + impact tracking",
      "Leak alerts & good-news toggles",
      "Evidence-backed recommendations",
      "Exception queues: approvals, dispatch, collections",
      "MIS dashboards & KPI tiles",
      "Scheduled report packs",
    ],
  },
] as const;

// Bundle savings math:
// Operations Suite = WMS + ERP + CRM = 7999 + 9999 + 6999 = 24,997 → bundle 14,999 → saves 9,998
// Business OS = everything (all 5 modules + full Zovi + unlimited users) → ₹45,000 (priced on scope, not a module discount)
// USD (international) list prices: modules $149–$299, Operations Suite $499, Business OS $1,199 — benchmarked
// against Cin7 Core ($349–$999/mo), Katana (~$299–$498/mo), Zoho One ($37–$105/user), NetSuite ($999 + $129–199/user).
export const BUNDLES: readonly PricingBundle[] = [
  {
    id: "operations-suite",
    name: "Operations Suite",
    tagline: "The core stack for distributors and manufacturers",
    moduleLabel: "WMS + ERP + CRM",
    monthlyPrice: 14999,
    usdMonthlyPrice: 499,
    moduleIds: ["wms", "erp", "crm"],
    highlights: ["Warehouse, inventory, sales, CRM and GST billing", "Purchase and sales orders, multi-site stock", "Finance: ledger, P&L and GSTR data"],
    savingsVsSeparate: 24997 - 14999, // ₹9,998
    popular: true,
    ctaHref: "/signup",
    ctaLabel: "Start 15-day free trial",
  },
  {
    id: "business-os",
    name: "Business OS",
    tagline: "Everything in Zoveto. Every module, full Zovi on WhatsApp, no user limits.",
    moduleLabel: "Everything included",
    monthlyPrice: 45000,
    usdMonthlyPrice: 1199,
    moduleIds: ["wms", "erp", "crm", "hrms", "intelligence"],
    highlights: ["All modules, including HR & payroll and Intelligence", "Full Zovi on WhatsApp: Daily Hustle List, leak alerts, answers", "Unlimited users, no per-seat charges"],
    savingsVsSeparate: 0,
    offer: FLAGSHIP_OFFER,
    popular: false,
    ctaHref: "/signup",
    ctaLabel: "Start 15-day free trial",
  },
] as const;

/** Lowest module price — used for "starting from" copy. */
export const MODULE_STARTING_PRICE = Math.min(...MODULES.map((m) => m.monthlyPrice));

export type PricingCurrency = "inr" | "usd";

/** Format a list price in the selected currency (INR uses Indian grouping). */
export function formatListPrice(inr: number, usd: number, currency: PricingCurrency): string {
  return currency === "usd"
    ? new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(usd)
    : new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(inr);
}

/** Lowest module price in USD — "starting from" copy. */
export const MODULE_STARTING_PRICE_USD = Math.min(...MODULES.map((m) => m.usdMonthlyPrice));

/** Monthly saving of a bundle vs buying its modules separately (0 when the bundle is priced on scope). */
export function bundleSavings(bundle: PricingBundle, currency: PricingCurrency): number {
  const sum = bundle.moduleIds.reduce((acc, id) => {
    const m = MODULES.find((x) => x.id === id);
    return acc + (m ? (currency === "usd" ? m.usdMonthlyPrice : m.monthlyPrice) : 0);
  }, 0);
  const price = currency === "usd" ? bundle.usdMonthlyPrice : bundle.monthlyPrice;
  return Math.max(0, sum - price);
}

export type { BillingCycle };
export type PricingIndustry = "traders" | "fmcg-cosmetics";

export const PRICING_INDUSTRIES: readonly { id: PricingIndustry; label: string; short: string }[] = [
  { id: "traders", label: "Traders & distributors", short: "Traders" },
  { id: "fmcg-cosmetics", label: "FMCG & Cosmetics", short: "FMCG & Cosmetics" },
];

/** The single plan for FMCG and cosmetics manufacturers: everything included, one price. */
export const FMCG_COSMETICS_PLAN = {
  id: "fmcg-cosmetics",
  name: "FMCG & Cosmetics",
  tagline: "One plan with everything a cosmetics or FMCG plant runs on, from brand brief to GST invoice.",
  offer: FLAGSHIP_OFFER,
  highlights: [
    "Approved formula and ingredient master with cost and density",
    "Samples, NPD and stability studies linked to the formula",
    "Artwork with maker-checker approval before every run",
    "Packaging BOM, planning shortages to purchase requests",
    "PPIC: 9-stage order tracker from planning to dispatch",
    "Inventory, warehouse, CRM, finance, HR & payroll",
    "Full Zovi on WhatsApp for owners and managers",
    "Unlimited users, no per-seat charges",
  ],
  ctaHref: "/signup",
} as const;

export type OfferPrice = {
  /** Amount charged for the chosen cycle. */
  amount: number;
  /** List price before discount for the same cycle (null when there is no discount, e.g. USD). */
  list: number | null;
  /** Monthly equivalent when billed yearly. */
  perMonthEquivalent: number | null;
  /** Saving vs paying monthly for 12 months (yearly only). */
  yearlySaving: number;
};

/** Resolve the price shown for an offer, billing cycle and currency. */
export function offerPrice(offer: PlanOffer, cycle: BillingCycle, currency: PricingCurrency): OfferPrice {
  const usd = currency === "usd";
  const monthly = usd ? offer.usdMonthly : offer.monthly;
  if (cycle === "monthly") {
    return { amount: monthly, list: usd ? null : offer.listMonthly, perMonthEquivalent: null, yearlySaving: 0 };
  }
  const yearly = usd ? offer.usdYearly : offer.yearly;
  return {
    amount: yearly,
    list: usd ? null : offer.listYearly,
    perMonthEquivalent: Math.round(yearly / 12),
    yearlySaving: Math.max(0, monthly * 12 - yearly),
  };
}

/** Format an amount already in the chosen currency. */
export function formatAmount(amount: number, currency: PricingCurrency): string {
  return formatListPrice(amount, amount, currency);
}
