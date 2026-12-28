import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { describe, it } from "node:test";
import { BLOG_POSTS, getBlogPost } from "./blog-posts";
import { buildSitemapEntries } from "./seo-sitemap";

const NEW_POSTS = [
  {
    slug: "multi-godown-inventory-reconciliation-india",
    links: [
      "/warehouse-management-system-india",
      "/erp-software-distributors-india",
      "/templates",
      "/contact#demo",
    ],
  },
  {
    slug: "partial-dispatch-backorder-management-distributors-india",
    links: ["/order-to-cash-software-india", "/erp-software-distributors-india", "/contact#demo"],
  },
  {
    slug: "dealer-credit-limit-overdue-receivables-control-india",
    links: [
      "/order-to-cash-software-india",
      "/templates",
      "/erp-software-distributors-india",
      "/contact#demo",
    ],
  },
  {
    slug: "gstr-1-e-invoice-e-way-bill-reconciliation-distributors-india",
    links: ["/gst-billing-software-india", "/order-to-cash-software-india", "/contact#demo"],
  },
  {
    slug: "busy-marg-tally-to-unified-company-os-migration-india",
    links: [
      "/tally-alternative-india",
      "/migrate-from-tally",
      "/company-operating-system-india",
      "/contact#demo",
    ],
  },
  {
    slug: "grn-qc-hold-batch-traceability-indian-manufacturers",
    links: [
      "/industries/manufacturing",
      "/ppic-software",
      "/company-operating-system-india",
      "/contact#demo",
    ],
  },
] as const;

const FORBIDDEN = [
  /alongside tally/i,
  /beside tally/i,
  /works with tally/i,
  /keep tally for accounts/i,
  /free setup/i,
  /15-day/i,
  /15 day/i,
  /\bVAT\b/,
  /ZATCA/,
  /HMRC/,
  /Stripe/,
  /Rock Tearr/i,
  /\u2014/,
  /\u2013/,
];

describe("new high-intent SEO blog posts", () => {
  it("registers all six posts with covers, sitemap URLs and required internal links", () => {
    delete process.env.NEXT_PUBLIC_SITE_URL;
    const urls = new Set(buildSitemapEntries().map((e) => e.url));
    const slugPage = readFileSync(join(process.cwd(), "app/(marketing)/blog/[slug]/page.tsx"), "utf8");

    for (const post of NEW_POSTS) {
      const meta = getBlogPost(post.slug);
      assert.ok(meta, post.slug);
      assert.ok(meta!.coverImage, `${post.slug} cover`);
      assert.ok(existsSync(join(process.cwd(), "public", meta!.coverImage!.replace(/^\//, ""))), meta!.coverImage);
      assert.ok(urls.has(`https://zoveto.com/blog/${post.slug}`), `sitemap ${post.slug}`);
      assert.match(slugPage, new RegExp(`"${post.slug}"`));

      const src = readFileSync(join(process.cwd(), "app/(marketing)/blog/_posts", `${post.slug}.tsx`), "utf8");
      for (const href of post.links) {
        assert.ok(src.includes(`href="${href}"`), `${post.slug} missing ${href}`);
      }
      assert.match(src, /14-day free trial/);
      assert.match(src, /Frequently asked questions/);
      for (const re of FORBIDDEN) {
        assert.doesNotMatch(src, re, `${post.slug} matched ${re}`);
      }
    }

    assert.equal(BLOG_POSTS.length >= 25, true);
  });
});
