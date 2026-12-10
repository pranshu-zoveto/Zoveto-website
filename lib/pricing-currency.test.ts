import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { BUNDLES, FLAGSHIP_OFFER, FMCG_COSMETICS_PLAN, MODULES, bundleSavings, formatListPrice, offerPrice } from "@/lib/pricing-modules";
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

describe("Flagship offer (Business OS + FMCG & Cosmetics)", () => {
  it("shows ₹50,000 struck to ₹45,000 monthly and ₹5,00,000 struck to ₹4,50,000 yearly", () => {
    const m = offerPrice(FLAGSHIP_OFFER, "monthly", "inr");
    assert.deepEqual([m.list, m.amount], [50000, 45000]);
    const y = offerPrice(FLAGSHIP_OFFER, "yearly", "inr");
    assert.deepEqual([y.list, y.amount, y.perMonthEquivalent, y.yearlySaving], [500000, 450000, 37500, 90000]);
  });
  it("Business OS and the FMCG & Cosmetics plan use the same terms", () => {
    assert.equal(BUNDLES.find((b) => b.id === "business-os")!.offer, FLAGSHIP_OFFER);
    assert.equal(FMCG_COSMETICS_PLAN.offer, FLAGSHIP_OFFER);
  });
  it("USD has no struck-through price", () => {
    assert.equal(offerPrice(FLAGSHIP_OFFER, "monthly", "usd").list, null);
  });
});
