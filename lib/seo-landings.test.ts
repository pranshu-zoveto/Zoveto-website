import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { getAllSeoLandings, SEO_LANDING_PATHS } from "./seo-landings";

const MAX_META_TITLE = 62;
const MIN_DESC = 130;
const MAX_DESC = 165;

describe("seo-landings", () => {
  const requiredNewPaths = [
    "/crm-software-india",
    "/hr-payroll-software-india",
    "/ai-business-automation-india",
    "/gst-billing-software-india",
    "/tally-alternative-india",
    "/erp-software-distributors-india",
    "/erp-for-msme-distributors-india",
    "/order-to-cash-software-beside-tally",
    "/migrate-from-tally",
    "/migrate-from-zoho",
    "/migrate-from-excel",
  ] as const;

  it("has unique paths and slugs", () => {
    const paths = getAllSeoLandings().map((l) => l.path);
    assert.equal(new Set(paths).size, paths.length);
    assert.deepEqual(paths, [...SEO_LANDING_PATHS]);
  });

  it("includes new non-blog landing and migration pages", () => {
    for (const path of requiredNewPaths) {
      assert.ok(SEO_LANDING_PATHS.includes(path), `missing ${path}`);
    }
  });

  it("each landing has optimized meta and readable H1", () => {
    for (const l of getAllSeoLandings()) {
      assert.ok(l.h1.length >= 24 && l.h1.length <= 120, `h1 length for ${l.path}`);
      assert.ok(l.metaTitle.length > 0 && l.metaTitle.length <= MAX_META_TITLE, `title length for ${l.path}`);
      assert.ok(
        l.metaDescription.length >= MIN_DESC && l.metaDescription.length <= MAX_DESC,
        `description length for ${l.path}`,
      );
      assert.ok(l.intro.includes("India") || l.h1.includes("India"), `India intent for ${l.path}`);
      assert.ok(l.sections.length >= 2, `sections for ${l.path}`);
      assert.ok(l.directAnswer.length >= 40, `directAnswer for ${l.path}`);
      assert.ok(l.faqs.length >= 5, `faqs for ${l.path}`);
      const faqQs = l.faqs.map((f) => f.q);
      assert.equal(new Set(faqQs).size, faqQs.length, `unique FAQ questions for ${l.path}`);
      assert.ok(l.deepLink.href.startsWith("/"), `deep link for ${l.path}`);
      assert.ok(l.breadcrumbName.length >= 8, `breadcrumb for ${l.path}`);
    }
  });

  it("keeps the new ICP pages distinct from nearby distributor and Tally pages", () => {
    const msme = getAllSeoLandings().find((l) => l.path === "/erp-for-msme-distributors-india");
    const distributors = getAllSeoLandings().find((l) => l.path === "/erp-software-distributors-india");
    const besideTally = getAllSeoLandings().find((l) => l.path === "/order-to-cash-software-beside-tally");
    const tallyAlt = getAllSeoLandings().find((l) => l.path === "/tally-alternative-india");
    assert.ok(msme && distributors && besideTally && tallyAlt);
    assert.notEqual(msme!.metaTitle, distributors!.metaTitle);
    assert.notEqual(msme!.h1, distributors!.h1);
    assert.notEqual(msme!.metaDescription, distributors!.metaDescription);
    assert.notEqual(besideTally!.metaTitle, tallyAlt!.metaTitle);
    assert.notEqual(besideTally!.h1, tallyAlt!.h1);
    assert.notEqual(besideTally!.metaDescription, tallyAlt!.metaDescription);
    assert.ok(msme!.related?.some((r) => r.href === "/erp-software-distributors-india"));
    assert.ok(besideTally!.related?.some((r) => r.href === "/tally-alternative-india"));
    assert.doesNotMatch(JSON.stringify(besideTally), /integrat(?:e|es|ion)|sync(?:s|ing)? with Tally|Tally connector/i);
  });

  it("new landing pages avoid excluded case-study references", () => {
    const newPathSet = new Set<string>(requiredNewPaths);
    for (const l of getAllSeoLandings().filter((item) => newPathSet.has(item.path))) {
      const haystack = JSON.stringify(l).toLowerCase();
      assert.doesNotMatch(haystack, /rock\s*tear|rtp/);
    }
  });
});
