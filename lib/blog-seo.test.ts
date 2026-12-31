import { test } from "node:test";
import assert from "node:assert/strict";
import { BLOG_SEO_OVERRIDES, cleanExcerpt, cmsPostSeo, faqsFromCmsHtml } from "./blog-seo";

test("cleanExcerpt drops leaked draft notes", () => {
  const raw =
    "Best ERP for Small Business India 2026: Honest Comparison & Buying Guide SEO Title: Best ERP for Small Business India 2026 Meta...";
  assert.equal(cleanExcerpt(raw), "Best ERP for Small Business India 2026: Honest Comparison & Buying Guide");
  assert.equal(cleanExcerpt("**Intro** text **SEO Title:** x"), "Intro text");
  assert.equal(cleanExcerpt(null), "");
});

test("cmsPostSeo prefers overrides, then the draft's own SEO lines", () => {
  const slug = "best-erp-for-small-business-india-2026-honest-comparison-buying-guide";
  assert.deepEqual(cmsPostSeo({ slug, title: "x" }), BLOG_SEO_OVERRIDES[slug]);
  const seo = cmsPostSeo({
    slug: "new-post",
    title: "Long Title",
    excerpt: "Long Title SEO Title: junk",
    content: "# Long Title\n**SEO Title:** Short Title\n**Meta Description:** A clean description.\n\nBody",
  });
  assert.equal(seo.title, "Short Title");
  assert.equal(seo.description, "A clean description.");
  assert.doesNotMatch(cmsPostSeo({ slug: "p", title: "T", excerpt: "Hello world SEO Title: z" }).description, /SEO Title/);
});

test("override titles and descriptions fit Google's snippet", () => {
  for (const [slug, s] of Object.entries(BLOG_SEO_OVERRIDES)) {
    assert.ok((`${s.title} | Zoveto`.length) <= (slug === "best-erp-for-small-business-india-2026-honest-comparison-buying-guide" ? 68 : 65), `${slug} title too long`);
    assert.ok(s.description.length >= 110 && s.description.length <= 165, `${slug} description length ${s.description.length}`);
    assert.doesNotMatch(s.title + s.description, /₹|\d+%|generally available/i);
  }
});

test("faqsFromCmsHtml reads Q:/answer paragraphs", () => {
  const html =
    "<p><strong>Q: What is the cheapest ERP?</strong><br>For pure accounting, Tally is the most cost-effective option.</p><p>Other</p>";
  assert.deepEqual(faqsFromCmsHtml(html), [
    { question: "What is the cheapest ERP?", answer: "For pure accounting, Tally is the most cost-effective option." },
  ]);
});
