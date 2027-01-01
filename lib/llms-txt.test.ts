import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import { buildLlmsTxt, formatIndianPhone } from "./llms-txt";
import { getAllSeoLandings } from "./seo-landings";
import { COMPARE_PAGES } from "./compare-pages";
import { PUBLIC_INDUSTRY_SLUGS } from "./industries";

describe("llms.txt", () => {
  it("builds plain-text with brand, contact, and canonical pages", () => {
    const txt = buildLlmsTxt();
    assert.match(txt, /ZOVETO TECHNOLOGIES LLP/);
    assert.match(txt, /ACY-6400/);
    assert.match(txt, /https:\/\/zoveto\.com/);
    assert.match(txt, /info@zoveto\.com/);
    assert.match(txt, /security@zoveto\.com/);
    assert.match(txt, /warehouse-management-system-india/);
    assert.match(txt, /command-center/);
    assert.doesNotMatch(txt, /SOC 2 certified/i);
  });

  it("lists every landing, industry and comparison page", () => {
    const txt = buildLlmsTxt();
    for (const l of getAllSeoLandings()) assert.ok(txt.includes(`https://zoveto.com${l.path})`), l.path);
    for (const s of PUBLIC_INDUSTRY_SLUGS) assert.ok(txt.includes(`/industries/${s})`), s);
    for (const c of COMPARE_PAGES) assert.ok(txt.includes(`/compare/${c.slug})`), c.slug);
  });

  it("states official facts and no banned claims", () => {
    const txt = buildLlmsTxt();
    assert.match(txt, /\+91 92173 80146/);
    assert.match(txt, /14-day free trial/);
    assert.match(txt, /no free plan or free tier/i);
    assert.match(txt, /Business hours: Monday to Friday, 10:00 AM to 7:00 PM IST/);
    assert.match(txt, /Pranshu Gupta, Founder & CEO/);
    assert.match(txt, /Gourvansh Raina, Co-founder & CTO/);
    assert.match(txt, /https:\/\/x\.com\/ZOVETOofficial/);
    assert.doesNotMatch(txt, /twitter\.com\/zoveto(?:\s|$)|x\.com\/zoveto(?:\s|$)/i);
    assert.doesNotMatch(txt, /generally available|89%|94%|₹\s?\d/i);
  });

  it("formats Indian phone numbers", () => {
    assert.equal(formatIndianPhone("919217380146"), "+91 92173 80146");
  });

  it("exposes an App Router route handler", () => {
    assert.ok(fs.existsSync(path.join(process.cwd(), "app/llms.txt/route.ts")));
  });
});
