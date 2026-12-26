import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, it } from "node:test";
import { EXCEL_TEMPLATES, EXCEL_TEMPLATES_PATH } from "@/lib/excel-templates";
import { buildSitemapEntries } from "@/lib/seo-sitemap";

const EXPECTED_SHA256: Record<string, string> = {
  "tally_vs_godown_stock_reconciliation_zoveto.xlsx":
    "a26764980c2ba1c29c0bec3980a30d527f7357d78dbeb00f36525884e3cb8a45",
  "dealer_credit_outstanding_followup_tracker_zoveto.xlsx":
    "525c8539465b6e88d33f4523dcd65ef2b53a0268e7e84e8b9bdcb0741ad589fb",
  "dispatch_vs_gst_invoice_checklist_zoveto.xlsx":
    "c0ea1d69adeaf8b048bc761f1c8523bb313437ea6b7a94652e4da568d2a3304c",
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
    assert.match(page, /Start 15-day free trial|TRIAL_CTA_LABEL/);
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
});
