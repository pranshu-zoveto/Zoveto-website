import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { BUNDLES, MODULES, bundleSavings, formatListPrice } from "@/lib/pricing-modules";
import { BILLING_BUNDLES } from "@/lib/modular-billing-config";
import { RAZORPAY_PLAN_SPECS } from "@/lib/razorpay-plans";
import { USD_RATE_INR } from "@/lib/pricing-display";

describe("pricing: Business OS and USD list prices", () => {
  it("Business OS is ₹45,000 everywhere it is shown or charged", () => {
    const os = BUNDLES.find((b) => b.id === "business-os")!;
    assert.equal(os.monthlyPrice, 45000);
    assert.equal(BILLING_BUNDLES.find((b) => b.key === "business-os")!.monthlyPrice, 45000);
    assert.equal(RAZORPAY_PLAN_SPECS["business-os"].amountPaise, 4500000);
    assert.ok(os.highlights.some((h) => /unlimited users/i.test(h)));
    assert.ok(os.highlights.some((h) => /zovi/i.test(h)));
  });

  it("every module and bundle has a USD price above a straight INR conversion", () => {
    for (const item of [...MODULES, ...BUNDLES]) {
      assert.ok(item.usdMonthlyPrice > item.monthlyPrice / USD_RATE_INR, `${item.name} USD price too low`);
    }
  });

  it("never claims savings for a bundle that costs more than its modules", () => {
    const os = BUNDLES.find((b) => b.id === "business-os")!;
    assert.equal(bundleSavings(os, "inr"), 0);
    const ops = BUNDLES.find((b) => b.id === "operations-suite")!;
    assert.ok(bundleSavings(ops, "inr") > 0 && bundleSavings(ops, "usd") > 0);
  });

  it("formats INR with Indian grouping and USD with dollars", () => {
    assert.equal(formatListPrice(45000, 1199, "inr"), "₹45,000");
    assert.equal(formatListPrice(45000, 1199, "usd"), "$1,199");
  });
});
