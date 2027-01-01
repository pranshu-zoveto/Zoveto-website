import { BUNDLES, MODULE_STARTING_PRICE } from "@/lib/pricing-modules";

const inr = (n: number) => `\u20b9${n.toLocaleString("en-IN")}`;
const everything = BUNDLES.find((b) => b.id === "business-os")!;

/** Read from the price list, so the hub can't show an old price. Kept out of content.ts, which the browser loads. */
export const HUB_PRICE = {
  amount: inr(everything.monthlyPrice),
  includes: "Every module. Unlimited users.",
  trial: "14-day free trial for qualified teams.",
  note: `Excluding GST. Single modules start at ${inr(MODULE_STARTING_PRICE)} a month.`,
} as const;
