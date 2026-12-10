import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";

function readPageSource(): string {
  return fs.readFileSync(path.join(process.cwd(), "app/(marketing)/page.tsx"), "utf8");
}

describe("home landing critical path (LCP)", () => {
  it("does not pull gsap onto the main page entry (desktop chunk only)", () => {
    const src = readPageSource();
    assert.ok(!src.includes('from "gsap"') && !src.includes("from 'gsap'"));
    assert.ok(!src.includes('from "gsap/') && !src.includes("from 'gsap/"));
  });

  it("does not mount the GSAP system animation on the homepage", () => {
    const src = readPageSource();
    assert.ok(!src.includes("dashboard-scroll-desktop"));
    assert.ok(!src.includes("DashboardScrollDesktop"));
    assert.ok(!src.includes("DashboardDesktopLoadingFallback"));
    assert.ok(!src.includes("DashboardMobileModules"));
  });

  it("keeps an SSR-first product heading on the page", () => {
    const src = readPageSource();
    assert.ok(src.includes("HomeProductHero"));
    assert.ok(src.includes("product-demo-heading") || src.includes("HomeProductHero"));
  });

  it("places the product tour before the system section", () => {
    const src = readPageSource();
    const product = src.indexOf("<ProductTourInteractive");
    const system = src.indexOf("<HomeSystem ");
    assert.ok(product >= 0, "product tour should render on the homepage");
    assert.ok(system >= 0, "system section should still render");
    assert.ok(product < system, "product must appear before the system section");
    assert.ok(!src.includes("<HomeHeroLcpShell"), "old marketing hero shell must not precede the product");
  });

  it("keeps the homepage to six content sections in a fixed order (Dec 2026 compact homepage)", () => {
    const src = readPageSource();
    const order = ["<HomeProductHero", "<ProblemSection", "<HomeSystem ", "<HomeOwnersAndIndustries", "<HomeHowToStart", "<LandingFAQSection", "<FinalCTASection"];
    const idx = order.map((tag) => src.indexOf(tag));
    idx.forEach((i, n) => assert.ok(i >= 0, `${order[n]} missing`));
    for (let n = 1; n < idx.length; n++) assert.ok(idx[n - 1] < idx[n], `${order[n - 1]} must precede ${order[n]}`);
    for (const removed of ["<FeaturesSection", "<PricingSection", "<ComparisonSection", "<HeardThisBeforeSection", "<LogoStrip", "<ZeroClientTrustSection"]) {
      assert.ok(!src.includes(removed), `${removed} should not be on the homepage`);
    }
  });

  it("does not pull the old scroll-animation chunks onto the homepage", () => {
    const page = readPageSource();
    assert.ok(!page.includes("dashboard-scroll-mobile"));
    assert.ok(!page.includes("dashboard-scroll-desktop"));
    assert.ok(fs.existsSync(path.join(process.cwd(), "components/sections/home/StaticDashboardHero.tsx")));
    assert.ok(!fs.existsSync(path.join(process.cwd(), "components/sections/DashboardScrollSection.tsx")));
  });

  it("does not mount the product-demo reel on the homepage entry", () => {
    const page = readPageSource();
    assert.ok(!page.includes("ProductDemoReel"));
    assert.ok(!page.includes("ProductDemoReelPinned"));
  });
});
