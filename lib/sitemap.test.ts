import assert from "node:assert/strict";
import { afterEach, describe, it } from "node:test";
import { buildSitemapEntries } from "@/lib/seo-sitemap";
import { PUBLIC_INDUSTRY_SLUGS } from "@/lib/industries";
import { getAllProofSlugs } from "@/lib/operational-proof";

describe("sitemap buildSitemapEntries", () => {
  const prev = process.env.NEXT_PUBLIC_SITE_URL;

  afterEach(() => {
    if (prev === undefined) delete process.env.NEXT_PUBLIC_SITE_URL;
    else process.env.NEXT_PUBLIC_SITE_URL = prev;
  });

  it("emits only https zoveto.com URLs when env unset", () => {
    delete process.env.NEXT_PUBLIC_SITE_URL;
    const entries = buildSitemapEntries();
    assert.ok(entries.length > 8, "expected many URLs");

    for (const e of entries) {
      assert.ok(e.url.startsWith("https://zoveto.com"), e.url);
      assert.ok(!e.url.includes("localhost"), e.url);
      assert.ok(!e.url.includes("127.0.0.1"), e.url);
      assert.ok(!e.url.includes("www.zoveto.com"), e.url);
      assert.ok(!e.url.includes("/login"), `unexpected login: ${e.url}`);
    }

    assert.ok(entries.some((e) => e.url === "https://zoveto.com/team"));
    assert.ok(entries.some((e) => e.url === "https://zoveto.com/operational-proof"));
    assert.ok(entries.some((e) => e.url === "https://zoveto.com/command-center"));
    for (const slug of getAllProofSlugs()) {
      assert.ok(entries.some((e) => e.url === `https://zoveto.com/operational-proof/${slug}`), slug);
    }

    assert.ok(entries.some((e) => e.url === "https://zoveto.com/faq"));
    assert.ok(entries.some((e) => e.url === "https://zoveto.com/implementation"));
    assert.ok(entries.some((e) => e.url === "https://zoveto.com/company-operating-system-india"));
    assert.ok(entries.some((e) => e.url === "https://zoveto.com/system"));
    assert.ok(entries.some((e) => e.url === "https://zoveto.com/reorder-point-calculator"));
    assert.ok(entries.some((e) => e.url === "https://zoveto.com/templates"));
    assert.ok(entries.some((e) => e.url === "https://zoveto.com/crm-software-india"));
    assert.ok(entries.some((e) => e.url === "https://zoveto.com/hr-payroll-software-india"));
    assert.ok(entries.some((e) => e.url === "https://zoveto.com/ai-business-automation-india"));
    assert.ok(entries.some((e) => e.url === "https://zoveto.com/gst-billing-software-india"));
    assert.ok(entries.some((e) => e.url === "https://zoveto.com/tally-alternative-india"));
    assert.ok(entries.some((e) => e.url === "https://zoveto.com/erp-software-distributors-india"));
    assert.ok(entries.some((e) => e.url === "https://zoveto.com/blog/erp-for-msme-distributors-india"));
    assert.ok(entries.some((e) => e.url === "https://zoveto.com/blog/order-to-cash-software-for-msme-distributors"));
    assert.ok(entries.some((e) => e.url === "https://zoveto.com/order-to-cash-software-india"));
    assert.ok(!entries.some((e) => e.url === "https://zoveto.com/blog/order-to-cash-software-beside-tally"));
    assert.ok(!entries.some((e) => e.url === "https://zoveto.com/erp-for-msme-distributors-india"));
    assert.ok(!entries.some((e) => e.url === "https://zoveto.com/order-to-cash-software-for-msme-distributors"));
    assert.ok(entries.some((e) => e.url === "https://zoveto.com/migrate-from-tally"));
    assert.ok(entries.some((e) => e.url === "https://zoveto.com/migrate-from-zoho"));
    assert.ok(entries.some((e) => e.url === "https://zoveto.com/migrate-from-excel"));
    assert.ok(entries.some((e) => e.url === "https://zoveto.com/compare/vyapar-vs-zoveto"));
    assert.ok(entries.some((e) => e.url === "https://zoveto.com/compare/freshsales-vs-zoveto"));
    assert.ok(entries.some((e) => e.url === "https://zoveto.com/compare/gohighlevel-vs-zoveto"));
    assert.ok(
      !entries.some((e) => e.url === "https://zoveto.com/case-studies"),
      "Should exclude redirected case-studies root",
    );


    for (const slug of PUBLIC_INDUSTRY_SLUGS) {
      assert.ok(entries.some((e) => e.url === `https://zoveto.com/industries/${slug}`), slug);
    }
  });

  it("respects NEXT_PUBLIC_SITE_URL override", () => {
    process.env.NEXT_PUBLIC_SITE_URL = "https://staging.example.com";
    const entries = buildSitemapEntries();
    assert.ok(entries.every((e) => e.url.startsWith("https://staging.example.com")));
  });

  it("sets blog lastModified from published dates", () => {
    delete process.env.NEXT_PUBLIC_SITE_URL;
    const entries = buildSitemapEntries().filter((e) => e.url.includes("/blog/") && !e.url.endsWith("/blog"));
    assert.ok(entries.length > 0);
    for (const e of entries) {
      assert.ok(e.lastModified, e.url);
      const s = typeof e.lastModified === "string" ? e.lastModified : e.lastModified.toISOString();
      assert.match(s, /^\d{4}-\d{2}-\d{2}T/);
    }
  });
});
