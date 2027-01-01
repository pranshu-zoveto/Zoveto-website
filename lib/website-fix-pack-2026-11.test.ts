import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import { ROBOTS_DISALLOW_PREFIXES } from "@/lib/seo-crawl-policy";
import { TEAM_MEMBERS } from "@/lib/team";
import { VERIFIED_SAME_AS } from "@/lib/social";
import { buildLlmsTxt } from "@/lib/llms-txt";

const read = (p: string) => fs.readFileSync(path.join(process.cwd(), p), "utf8");

describe("website fix pack (28 Nov 2026) regressions", () => {
  it("www redirects to the apex with a fresh absolute URL, never to itself", () => {
    const proxy = read("proxy.ts");
    assert.match(proxy, /new URL\(`\$\{pathname\}\$\{search\}`, "https:\/\/zoveto\.com"\)/);
    assert.ok(!proxy.includes('url.search = ""'), "/contact must not strip intent/slug");
  });

  it("legacy FMCG slugs 301 to the live industry page", () => {
    const cfg = read("next.config.mjs");
    for (const s of ["/industries/fmcg-cosmetics", "/modules/fmcg-cosmetics", "/modules/cosmetics-fmcg", "/modules/cosmetics"]) {
      assert.ok(cfg.includes(`source: "${s}", destination: "/industries/cosmetics-fmcg"`), s);
    }
    const blog = read("app/(marketing)/blog/_posts/cosmetics-fmcg-manufacturing-software-2026.tsx");
    assert.ok(!/href="\/(industries|modules)\/fmcg-cosmetics"/.test(blog));
  });

  it("does not link the unofficial @zoveto X profile anywhere", () => {
    assert.ok(VERIFIED_SAME_AS.includes("https://x.com/ZOVETOofficial"));
    assert.ok(!VERIFIED_SAME_AS.some((u) => /(?:twitter|x)\.com\/zoveto\/?$/i.test(u)));
    assert.ok(!read("components/layout/Footer.tsx").includes("twitter.com/zoveto"));
    assert.ok(!read("app/layout.tsx").includes('"@zoveto"'));
    assert.ok(!/twitter\.com\/zoveto|X \(Twitter\)/.test(buildLlmsTxt()));
  });

  it("team shows Pranshu as CEO and Mehta Gourvansh Raina as CTO, full name on the privacy page too", () => {
    const names = TEAM_MEMBERS.map((m) => `${m.name}|${m.role}`);
    assert.ok(names.includes("Pranshu Gupta|CEO, Zoveto"));
    assert.ok(names.includes("Mehta Gourvansh Raina|CTO, Zoveto"));
    assert.ok(read("app/(marketing)/privacy/page.tsx").includes("Mehta Gourvansh Raina"));
  });

  it("footer and Organization schema carry the official phone", () => {
    assert.ok(read("components/layout/Footer.tsx").includes("CONTACT_PHONE_TEL"));
    assert.ok(read("components/seo/OrganizationSchema.tsx").includes("telephone:"));
  });

  it("robots lets Google fetch /_next/ assets and the apple touch icon", () => {
    assert.ok(!(ROBOTS_DISALLOW_PREFIXES as readonly string[]).includes("/_next/"));
    assert.ok(!(ROBOTS_DISALLOW_PREFIXES as readonly string[]).includes("/app"));
  });

  it("no 'free entry tier' claim and contact meta matches the 20-minute body", () => {
    assert.ok(!read("components/sections/LandingFAQSection.tsx").includes("free entry tier"));
    assert.ok(!read("app/(marketing)/contact/page.tsx").includes("30-minute"));
  });

  it("share image is a real 1200x630 PNG and security.txt exists", () => {
    const png = fs.readFileSync(path.join(process.cwd(), "public/og/zoveto-og-1200x630.png"));
    assert.equal(png.readUInt32BE(16), 1200);
    assert.equal(png.readUInt32BE(20), 630);
    assert.match(read("public/.well-known/security.txt"), /Contact: mailto:security@zoveto\.com/);
  });
});
