import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, it } from "node:test";
import { PricingOfferSchema } from "@/components/seo/PricingOfferSchema";
import { ProductSoftwareApplicationSchema } from "@/components/seo/ProductSoftwareApplicationSchema";
import { BUNDLES, FMCG_COSMETICS_PLAN, MODULES, MODULE_STARTING_PRICE } from "@/lib/pricing-modules";
import { PRICING_PAGE_FAQ } from "@/lib/pricing-page-faq";
import { buildPublicPricingOffers } from "@/lib/pricing-offer-schema";

const LEGACY_PLAN_NAMES = ["Starter", "Growth"];

function parseScript(script: { props?: { dangerouslySetInnerHTML?: { __html?: string } } }) {
  const html = script.props?.dangerouslySetInnerHTML?.__html;
  assert.ok(html, "expected JSON-LD script payload");
  return JSON.parse(html) as Record<string, unknown>;
}

function assertMonthlyOffer(offer: Record<string, unknown>, expectedName: string, expectedPrice: number) {
  assert.equal(offer["@type"], "Offer");
  assert.equal(offer.name, expectedName);
  assert.equal(offer.price, String(expectedPrice));
  assert.equal(offer.priceCurrency, "INR");
  const spec = offer.priceSpecification as Record<string, unknown>;
  assert.equal(spec["@type"], "UnitPriceSpecification");
  assert.equal(spec.price, String(expectedPrice));
  assert.equal(spec.priceCurrency, "INR");
  assert.equal(spec.unitText, "MONTH");
  assert.equal(spec.unitCode, "MON");
  assert.equal(spec.billingDuration, "P1M");
  assert.notEqual(spec.billingDuration, "P1Y");
}

describe("public pricing JSON-LD", () => {
  it("builds monthly offers from the visible catalog, including Operations Suite at ₹14,999", () => {
    const offers = buildPublicPricingOffers("https://zoveto.com/pricing");
    const names = offers.map((offer) => offer.name);
    for (const legacy of LEGACY_PLAN_NAMES) {
      assert.ok(!names.includes(legacy), `legacy plan ${legacy} must not appear in JSON-LD`);
    }
    assert.ok(names.includes("Operations Suite"));
    assert.ok(names.includes("Business OS"));
    assert.ok(names.includes(FMCG_COSMETICS_PLAN.name));
    for (const mod of MODULES) assert.ok(names.includes(mod.name), mod.name);

    const ops = offers.find((offer) => offer.name === "Operations Suite");
    assert.ok(ops);
    assert.equal(ops!.price, "14999");
    assert.equal(BUNDLES.find((b) => b.id === "operations-suite")!.monthlyPrice, 14999);
    assert.equal(MODULE_STARTING_PRICE, 5999);

    for (const offer of offers) {
      assertMonthlyOffer(offer as unknown as Record<string, unknown>, offer.name, Number(offer.price));
      assert.match(offer.description, /15-day free trial/);
    }
  });

  it("SoftwareApplication schema uses current plan names and monthly billing", () => {
    const payload = parseScript(ProductSoftwareApplicationSchema());
    assert.equal(payload["@type"], "SoftwareApplication");
    const offers = payload.offers as Array<Record<string, unknown>>;
    const names = offers.map((offer) => offer.name);
    assert.ok(!names.includes("Starter"));
    assert.ok(!names.includes("Growth"));
    const ops = offers.find((offer) => offer.name === "Operations Suite");
    assert.ok(ops, "Operations Suite offer missing");
    assertMonthlyOffer(ops!, "Operations Suite", 14999);
    const businessOs = offers.find((offer) => offer.name === "Business OS");
    assert.ok(businessOs);
    assertMonthlyOffer(businessOs!, "Business OS", 45000);
  });

  it("pricing AggregateOffer matches visible monthly catalog prices", () => {
    const payload = parseScript(PricingOfferSchema());
    assert.equal(payload["@type"], "AggregateOffer");
    assert.equal(payload.lowPrice, "5999");
    assert.equal(payload.highPrice, "45000");
    const offers = payload.offers as Array<Record<string, unknown>>;
    assert.equal(payload.offerCount, String(offers.length));
    const ops = offers.find((offer) => offer.name === "Operations Suite");
    assert.ok(ops);
    assertMonthlyOffer(ops!, "Operations Suite", 14999);
    assert.ok(!offers.some((offer) => offer.name === "Starter" || offer.name === "Growth"));
  });

  it("pricing FAQ still describes Operations Suite as monthly billed", () => {
    const yearly = PRICING_PAGE_FAQ.find((item) => item.question === "How does yearly billing work?");
    assert.ok(yearly);
    assert.match(yearly!.answer, /Operations Suite are billed monthly/);
    const difference = PRICING_PAGE_FAQ.find((item) => /Operations Suite and Business OS/.test(item.question));
    assert.ok(difference);
    assert.match(difference!.answer, /Operations Suite/);
    assert.doesNotMatch(difference!.answer, /Starter|Growth/);
  });

  it("homepage FAQ copy keeps Operations Suite at ₹14,999 and the 15-day free trial", () => {
    const src = readFileSync(join(process.cwd(), "components/sections/LandingFAQSection.tsx"), "utf8");
    assert.match(src, /15-day free trial/);
    assert.match(src, /Operations Suite at ₹14,999/);
    assert.doesNotMatch(src, /Starter|Growth plan/);
  });
});
