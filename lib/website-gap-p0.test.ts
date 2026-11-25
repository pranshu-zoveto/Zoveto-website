import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import { getSeoLandingByPath, SEO_LANDING_PATHS } from "@/lib/seo-landings";
import { getIndustryBySlug, PUBLIC_INDUSTRY_SLUGS } from "@/lib/industries";
import { buildSitemapEntries } from "@/lib/seo-sitemap";
import { BUNDLES } from "@/lib/pricing-modules";

const read = (rel: string) => fs.readFileSync(path.join(process.cwd(), rel), "utf8");

/** Claims the product brief forbids on the public site. */
const FORBIDDEN = [/\bCERT READY\b/i, /\bSOAK READY\b/i, /\bPRODUCT GREEN\b/i, /\bcertified\b/i, /\bISO \d{4,5}\b/, /\bAsk Zoveto anything\b/i];

describe("website gap brief P0", () => {
  it("/whatsapp landing exists, is honest about Meta setup, and is in the sitemap", () => {
    assert.ok(SEO_LANDING_PATHS.includes("/whatsapp"));
    const l = getSeoLandingByPath("/whatsapp");
    assert.ok(l);
    const text = JSON.stringify(l);
    assert.match(text, /WhatsApp Business/);
    assert.match(text, /Meta/);
    assert.match(text, /Daily Hustle List/);
    assert.match(text, /Zovi/);
    for (const re of FORBIDDEN) assert.doesNotMatch(text, re);
    const urls = buildSitemapEntries().map((e) => new URL(e.url).pathname);
    assert.ok(urls.includes("/whatsapp"));
    assert.ok(fs.existsSync(path.join(process.cwd(), "app/(marketing)/whatsapp/page.tsx")));
  });

  it("cosmetics-fmcg industry page is public, honest, and in the sitemap", () => {
    assert.ok((PUBLIC_INDUSTRY_SLUGS as readonly string[]).includes("cosmetics-fmcg"));
    const ind = getIndustryBySlug("cosmetics-fmcg");
    assert.ok(ind);
    const text = JSON.stringify(ind);
    for (const word of ["formula", "stability", "maker-checker", "purchase request", "packaging BOM"]) {
      assert.ok(text.toLowerCase().includes(word.toLowerCase()), word);
    }
    for (const re of FORBIDDEN) assert.doesNotMatch(text, re);
    const urls = buildSitemapEntries().map((e) => new URL(e.url).pathname);
    assert.ok(urls.includes("/industries/cosmetics-fmcg"));
  });

  it("Intelligence pricing names the shipped owner surfaces instead of vague nudges", () => {
    const intel = read("lib/pricing-modules.ts");
    assert.match(intel, /Zovi/);
    assert.match(intel, /Daily Hustle List/);
    assert.doesNotMatch(intel, /AI nudges on stalled leads/);
    assert.ok(BUNDLES.length > 0);
  });

  it("/vision is clearly labelled early access and covers privacy for people tracking", () => {
    const l = getSeoLandingByPath("/vision");
    assert.ok(l);
    const text = JSON.stringify(l);
    assert.match(text, /early access/i);
    assert.match(text, /Digital Personal Data Protection/);
    for (const re of FORBIDDEN) assert.doesNotMatch(text, re);
    assert.doesNotMatch(text, /generally available|available to all customers today\./i);
    assert.ok(buildSitemapEntries().map((e) => new URL(e.url).pathname).includes("/vision"));
    assert.match(read("components/layout/Footer.tsx"), /\/vision/);
  });

  it("root title template does not double the brand suffix", () => {
    const layout = read("app/layout.tsx");
    assert.match(layout, /template:\s*"%s"/);
    assert.doesNotMatch(layout, /template:\s*"%s \| Zoveto"/);
  });

  it("homepage, nav, footer, and Command Center link the new surfaces", () => {
    assert.match(read("app/(marketing)/page.tsx"), /<HomeOwnersAndIndustries/);
    assert.match(read("components/layout/Navbar.tsx"), /href="\/whatsapp"/);
    const footer = read("components/layout/Footer.tsx");
    assert.match(footer, /\/whatsapp/);
    assert.match(footer, /\/industries\/cosmetics-fmcg/);
    assert.match(read("app/(marketing)/command-center/CommandCenterClient.tsx"), /href="\/whatsapp"/);
  });
});
