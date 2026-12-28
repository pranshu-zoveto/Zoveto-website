import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, it } from "node:test";
import { EXCEL_TEMPLATES, EXCEL_TEMPLATES_PATH } from "@/lib/excel-templates";
import { buildSitemapEntries } from "@/lib/seo-sitemap";

const EXPECTED_SHA256: Record<string, string> = {
  "books_vs_godown_stock_reconciliation_zoveto.xlsx":
    "cba9f4489a8b350adc61a0afe7a08aa87f8ac82ca82efecd42ae5bb194f24945",
  "dealer_credit_outstanding_followup_tracker_zoveto.xlsx":
    "d4d609a1f2f7932e423e7cc3b16baa1486b8ec93ec0036c6f2a8a0a11bd83f5c",
  "dispatch_vs_gst_invoice_checklist_zoveto.xlsx":
    "5db9d907aeee788dfec79ab60ea6841985e74ec99da2c70b855e4958ab34f544",
};

describe("excel templates page assets", () => {
  it("hosts the three verified workbooks unchanged", () => {
    assert.equal(EXCEL_TEMPLATES.length, 3);
    for (const template of EXCEL_TEMPLATES) {
      const filePath = join(process.cwd(), "public", "templates", template.fileName);
      const bytes = readFileSync(filePath);
      assert.ok(statSync(filePath).size > 0, `${template.fileName} must be non-empty`);
      assert.equal(bytes.subarray(0, 2).toString("utf8"), "PK", `${template.fileName} must be a zip/xlsx`);
      assert.equal(createHash("sha256").update(bytes).digest("hex"), EXPECTED_SHA256[template.fileName]);
      assert.equal(template.href, `/templates/${template.fileName}`);
    }
  });

  it("keeps /templates indexable and free of a download gate", () => {
    delete process.env.NEXT_PUBLIC_SITE_URL;
    const urls = buildSitemapEntries().map((e) => new URL(e.url).pathname);
    assert.ok(urls.includes(EXCEL_TEMPLATES_PATH));

    const page = readFileSync(join(process.cwd(), "app/(marketing)/templates/page.tsx"), "utf8");
    for (const template of EXCEL_TEMPLATES) {
      assert.ok(page.includes(template.href) || page.includes("template.href"), template.href);
      assert.ok(page.includes(template.downloadLabel) || page.includes("template.downloadLabel"));
    }
    assert.match(page, /download=\{template\.fileName\}/);
    assert.match(page, /Book a Demo/);
    assert.match(page, /Start 14-day free trial|TRIAL_CTA_LABEL/);
    assert.match(page, /EARLY_ACCESS_CTA_HREF/);
    assert.doesNotMatch(page, /Request early access/);
    assert.doesNotMatch(page, /href="\/signup"/);
    assert.doesNotMatch(page, /—/);
    assert.doesNotMatch(page, /Send Me the Templates/);

    const footer = readFileSync(join(process.cwd(), "components/layout/Footer.tsx"), "utf8");
    assert.match(footer, /href: "\/templates"/);

    const calculator = readFileSync(join(process.cwd(), "app/(marketing)/reorder-point-calculator/page.tsx"), "utf8");
    const ownerScore = readFileSync(join(process.cwd(), "app/(marketing)/owner-dependency-score/page.tsx"), "utf8");
    assert.match(calculator, /href="\/templates"/);
    assert.match(ownerScore, /href="\/templates"/);
  });

  it("uses standalone Company Operating System wording in workbook metadata and labels", () => {
    const catalog = readFileSync(join(process.cwd(), "lib", "excel-templates.ts"), "utf8");
    const page = readFileSync(join(process.cwd(), "app/(marketing)/templates/page.tsx"), "utf8");
    assert.match(catalog, /Books vs Godown Stock Reconciliation Sheet/);
    assert.doesNotMatch(catalog, /Tally vs Godown/);
    assert.doesNotMatch(page, /Tally vs godown/);
    assert.doesNotMatch(page, /beside Tally|alongside Tally|keep Tally/);
  });

  it("links relevant blog posts to /templates in body copy", () => {
    const posts = [
      "erp-for-msme-distributors-india.tsx",
      "order-to-cash-software-for-msme-distributors.tsx",
      "inventory-software-small-business-buyers-guide.tsx",
      "spare-parts-inventory-management.tsx",
      "fmcg-distribution-software-schemes-beats-claims.tsx",
      "fmcg-erp-software-2027.tsx",
      "cost-of-disconnected-software-india-smb.tsx",
      "gst-erp-software-india-2026.tsx",
      "erp-implementation-checklist.tsx",
      "erp-implementation-90-day-plan.tsx",
      "tally-vs-zoveto-cloud-erp-india.tsx",
      "multi-godown-inventory-reconciliation-india.tsx",
      "dealer-credit-limit-overdue-receivables-control-india.tsx",
    ];
    for (const file of posts) {
      const src = readFileSync(join(process.cwd(), "app/(marketing)/blog/_posts", file), "utf8");
      assert.match(src, /href="\/templates"|href=\{?"\/templates"\}?/, `${file} should link to /templates`);
    }
  });
});
