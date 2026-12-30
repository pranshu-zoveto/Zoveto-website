import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, it } from "node:test";
import { ERP_DISTRIBUTORS_FAQS, ERP_DISTRIBUTORS_H1, ERP_DISTRIBUTORS_META_DESCRIPTION, ERP_DISTRIBUTORS_META_TITLE } from "./erp-distributors-page";
import {
  ORDER_TO_CASH_FAQS,
  ORDER_TO_CASH_H1,
  ORDER_TO_CASH_META_DESCRIPTION,
  ORDER_TO_CASH_META_TITLE,
} from "./order-to-cash-page";
import { buildSitemapEntries } from "./seo-sitemap";
import { getBlogPost } from "./blog-posts";

const root = process.cwd();
const read = (rel: string) => readFileSync(join(root, rel), "utf8");

const FORBIDDEN = [
  /beside Tally/i,
  /beside-tally/i,
  /alongside Tally/i,
  /keep Tally/i,
  /Tally sync/i,
  /Tally add-on/i,
  /free setup/i,
  /15-day/i,
  /14,999/,
  /16,999/,
  /5,999/,
  /24,999/,
  /ComparisonPage/,
  /\u2014/,
  /\u2013/,
];

function visibleCopy(src: string): string {
  return src
    .replace(/\/\*[\s\S]*?\*\//g, " ")
    .replace(/\/\/.*$/gm, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\{[^}]+\}/g, " ")
    .replace(/className="[^"]*"/g, " ")
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, "&");
}

function wordCount(src: string): number {
  return visibleCopy(src)
    .split(/\s+/)
    .filter((w) => /[A-Za-z0-9]/.test(w)).length;
}

function pageBodyWordCount(src: string): number {
  const start = src.indexOf("<article");
  const body = start >= 0 ? src.slice(start) : src;
  return wordCount(body);
}

describe("standalone COS pillar pages", () => {
  it("keeps ERP and order-to-cash metadata on brief", () => {
    assert.equal(ERP_DISTRIBUTORS_META_TITLE, "Distribution ERP Software for Distributors in India | Zoveto");
    assert.equal(ERP_DISTRIBUTORS_H1, "ERP for MSME distributors in India");
    assert.ok(ERP_DISTRIBUTORS_META_DESCRIPTION.length <= 155);
    assert.equal(ORDER_TO_CASH_META_TITLE, "Order to Cash Software for Distributors in India | Zoveto");
    assert.equal(ORDER_TO_CASH_H1, "Order to cash software for Indian MSME distributors");
    assert.ok(ORDER_TO_CASH_META_DESCRIPTION.length <= 155);
    assert.equal(ERP_DISTRIBUTORS_FAQS.length, 8);
    assert.equal(ORDER_TO_CASH_FAQS.length, 8);
  });

  it("renders both routes with matching FAQ copy, trial CTAs and required schema types", () => {
    const erp = read("app/(marketing)/erp-software-distributors-india/page.tsx");
    const o2c = read("app/(marketing)/order-to-cash-software-india/page.tsx");
    const jsonLd = read("components/seo/PillarJsonLd.tsx");

    for (const faq of ERP_DISTRIBUTORS_FAQS) {
      assert.ok(erp.includes("ERP_DISTRIBUTORS_FAQS"), "ERP page uses shared FAQ source");
      assert.ok(faq.q.length > 0 && faq.a.length > 0);
    }
    for (const faq of ORDER_TO_CASH_FAQS) {
      assert.ok(o2c.includes("ORDER_TO_CASH_FAQS"), "O2C page uses shared FAQ source");
      assert.ok(faq.q.length > 0 && faq.a.length > 0);
    }

    for (const src of [erp, o2c]) {
      assert.match(src, /href=\{PILLAR_TRIAL_HREF\}/);
      assert.match(src, /href=\{PILLAR_DEMO_HREF\}/);
      assert.match(src, /Start your 14-day trial/);
      assert.match(src, /href="\/templates"/);
      assert.match(src, /href=\{PILLAR_PRICING_HREF\}/);
      assert.equal((src.match(/<h1[\s>]/g) ?? []).length, 0, "H1 is rendered through Text as=h1");
      assert.match(src, /as="h1"/);
    }

    assert.match(erp, /ORDER_TO_CASH_COMMERCIAL_PATH/);
    assert.match(erp, /ORDER_TO_CASH_GUIDE_PATH/);
    assert.match(o2c, /ORDER_TO_CASH_GUIDE_PATH/);
    assert.match(o2c, /ERP_DISTRIBUTORS_PATH/);

    for (const type of ["WebPage", "SoftwareApplication", "BreadcrumbList", "FAQPage"]) {
      assert.match(jsonLd, new RegExp(`"@type": "${type}"`));
    }
    assert.doesNotMatch(jsonLd, /"offers"|aggregateRating|"review"/);
    assert.doesNotMatch(jsonLd, /ComparisonPage/);
  });

  it("keeps standalone COS wording and bans dashes, prices and 15-day trial copy", () => {
    const files = [
      "app/(marketing)/erp-software-distributors-india/page.tsx",
      "app/(marketing)/order-to-cash-software-india/page.tsx",
      "app/(marketing)/blog/_posts/order-to-cash-software-for-msme-distributors.tsx",
      "lib/erp-distributors-page.ts",
      "lib/order-to-cash-page.ts",
      "components/seo/PillarCtaBand.tsx",
    ];
    for (const file of files) {
      const src = read(file);
      for (const re of FORBIDDEN) {
        assert.doesNotMatch(src, re, `${file} matched ${re}`);
      }
    }
  });

  it("puts the commercial order-to-cash URL in the sitemap and keeps the educational slug", () => {
    delete process.env.NEXT_PUBLIC_SITE_URL;
    const urls = buildSitemapEntries().map((e) => e.url);
    assert.ok(urls.includes("https://zoveto.com/order-to-cash-software-india"));
    assert.ok(urls.includes("https://zoveto.com/blog/order-to-cash-software-for-msme-distributors"));
    assert.ok(urls.includes("https://zoveto.com/erp-software-distributors-india"));
    assert.ok(!urls.includes("https://zoveto.com/blog/order-to-cash-software-india"));
  });

  it("keeps the educational post on the live slug and links to the commercial page", () => {
    const post = getBlogPost("order-to-cash-software-for-msme-distributors");
    assert.ok(post);
    assert.match(post!.title, /order to cash process/i);
    const body = read("app/(marketing)/blog/_posts/order-to-cash-software-for-msme-distributors.tsx");
    assert.match(body, /href="\/order-to-cash-software-india"/);
    assert.match(body, /href="\/templates"/);
    assert.match(body, /14-day/);
  });

  it("has enough body copy on both pillar pages", () => {
    const erpFaq = ERP_DISTRIBUTORS_FAQS.map((f) => `${f.q} ${f.a}`).join(" ");
    const o2cFaq = ORDER_TO_CASH_FAQS.map((f) => `${f.q} ${f.a}`).join(" ");
    const erpWords =
      pageBodyWordCount(read("app/(marketing)/erp-software-distributors-india/page.tsx")) + wordCount(erpFaq);
    const o2cWords = pageBodyWordCount(read("app/(marketing)/order-to-cash-software-india/page.tsx")) + wordCount(o2cFaq);
    assert.ok(erpWords >= 1800 && erpWords <= 2800, `ERP body words ${erpWords}`);
    assert.ok(o2cWords >= 1600 && o2cWords <= 2600, `O2C body words ${o2cWords}`);
  });
});
