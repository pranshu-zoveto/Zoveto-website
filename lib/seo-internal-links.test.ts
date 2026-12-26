import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, it } from "node:test";
import { buildSitemapEntries } from "@/lib/seo-sitemap";
import { isNoindexPath, isRobotsDisallowedPath, isSitemapExcludedPath } from "@/lib/seo-crawl-policy";
import { modules } from "@/lib/modules";
import { PUBLIC_INDUSTRY_SLUGS } from "@/lib/industries";
import {
  GUIDE_LINKS,
  INDUSTRY_GUIDES,
  MODULE_GUIDES,
  guidesForArticle,
} from "@/lib/seo-internal-links";

function sitemapPaths(): Set<string> {
  delete process.env.NEXT_PUBLIC_SITE_URL;
  return new Set(buildSitemapEntries().map((e) => new URL(e.url).pathname));
}

describe("contextual internal links", () => {
  it("only point at indexable sitemap URLs", () => {
    const paths = sitemapPaths();
    const all = [
      ...Object.values(GUIDE_LINKS),
      ...Object.values(MODULE_GUIDES).flat(),
      ...Object.values(INDUSTRY_GUIDES).flat(),
    ];
    for (const l of all) {
      assert.ok(paths.has(l.href), `${l.href} must be in the sitemap`);
      assert.ok(!isNoindexPath(l.href), `${l.href} must not be noindex`);
      assert.ok(!isRobotsDisallowedPath(l.href), `${l.href} must not be robots-blocked`);
      assert.ok(!isSitemapExcludedPath(l.href), `${l.href} must not be a redirect-only path`);
    }
  });

  it("give every module and public industry page 3-5 guides without duplicates or self-links", () => {
    for (const m of modules) {
      const links = MODULE_GUIDES[m.slug];
      assert.ok(links, `module ${m.slug} needs guides`);
      assert.ok(links.length >= 3 && links.length <= 5, `module ${m.slug}: 3-5 guides`);
      assert.equal(new Set(links.map((l) => l.href)).size, links.length, `module ${m.slug}: duplicate guide`);
    }
    for (const slug of PUBLIC_INDUSTRY_SLUGS) {
      const links = INDUSTRY_GUIDES[slug];
      assert.ok(links, `industry ${slug} needs guides`);
      assert.ok(links.length >= 3 && links.length <= 5, `industry ${slug}: 3-5 guides`);
      assert.ok(!links.some((l) => l.href === `/industries/${slug}`), `industry ${slug} links to itself`);
      assert.equal(new Set(links.map((l) => l.href)).size, links.length, `industry ${slug}: duplicate guide`);
    }
  });

  it("link every landing page that used to rely on the footer from at least one module or industry page", () => {
    const linked = new Set(
      [...Object.values(MODULE_GUIDES).flat(), ...Object.values(INDUSTRY_GUIDES).flat()].map((l) => l.href),
    );
    for (const href of [
      "/warehouse-management-system-india",
      "/inventory-management-software-india",
      "/hr-payroll-software-india",
      "/migrate-from-tally",
      "/migrate-from-excel",
      "/ai-business-automation-india",
      "/command-center",
      "/system",
      "/reorder-point-calculator",
      "/industries/stone-marble-tiles",
    ]) {
      assert.ok(linked.has(href), `${href} needs a contextual link`);
    }
  });

  it("picks guides from an article's topic", () => {
    const tally = guidesForArticle("Tally vs Zoveto: cloud ERP for India", "GST e-invoice and Tally data");
    assert.equal(tally[0].href, "/tally-alternative-india");
    assert.ok(tally.some((l) => l.href === "/migrate-from-tally"));
    assert.ok(tally.some((l) => l.href === "/gst-billing-software-india"));

    const cosmetics = guidesForArticle("Cosmetic formulation management", "batch, BOM and production planning");
    assert.equal(cosmetics[0].href, "/industries/cosmetics-fmcg");

    const generic = guidesForArticle("Notes", "nothing relevant here");
    assert.ok(generic.length >= 2, "always at least two guides");
    assert.ok(guidesForArticle("x", "tally gst stock warehouse crm payroll zoho excel", 5).length <= 5);
  });

  it("module, industry and blog pages render the guides and send early-access CTAs to the demo form", () => {
    const root = process.cwd();
    const read = (p: string) => readFileSync(join(root, p), "utf8");
    assert.match(read("app/(marketing)/modules/[slug]/page.tsx"), /<RelatedGuides/);
    assert.match(read("app/(marketing)/industries/[slug]/page.tsx"), /<RelatedGuides/);
    const blog = read("app/(marketing)/blog/[slug]/page.tsx");
    assert.match(blog, /<RelatedGuides/);
    for (const p of [
      "app/(marketing)/modules/[slug]/page.tsx",
      "app/(marketing)/blog/[slug]/page.tsx",
      "app/(marketing)/blog/page.tsx",
      "app/(marketing)/industries/[slug]/IndustryClient.tsx",
      "app/(marketing)/about/AboutNarrativeClient.tsx",
      "app/(marketing)/owner-dependency-score/page.tsx",
      "app/(marketing)/reorder-point-calculator/page.tsx",
      "app/(marketing)/templates/page.tsx",
      "components/faq/FaqHubClient.tsx",
      "components/sections/IndustriesSection.tsx",
    ]) {
      assert.doesNotMatch(read(p), /href="\/signup"/, `${p} should use EARLY_ACCESS_CTA_HREF, not /signup`);
    }
  });
});
