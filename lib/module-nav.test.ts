import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { getModuleNavLinks, MODULE_NAV_SLUGS } from "@/lib/module-nav";

describe("module nav", () => {
  it("uses canonical slug order", () => {
    assert.deepEqual(MODULE_NAV_SLUGS, [
      "inventory",
      "wms",
      "pos",
      "crm",
      "finance",
      "analytics",
      "hrms",
      "helpdesk",
      "procurement",
      "export",
      "import",
      "mro",
      "service",
      "marketing",
    ]);
  });

  it("maps slugs to hrefs and HRMS label", () => {
    const links = getModuleNavLinks();
    assert.equal(links.length, 14);
    assert.deepEqual(
      links.map((l) => l.slug),
      [...MODULE_NAV_SLUGS]
    );
    assert.deepEqual(
      links.map((l) => l.href),
      [
        "/modules/inventory",
        "/modules/wms",
        "/modules/pos",
        "/modules/crm",
        "/modules/finance",
        "/modules/analytics",
        "/modules/hrms",
        "/modules/helpdesk",
        "/modules/procurement",
        "/modules/export",
        "/modules/import",
        "/modules/mro",
        "/modules/service",
        "/modules/marketing",
      ]
    );
    const hrms = links.find((l) => l.slug === "hrms");
    assert.ok(hrms);
    assert.equal(hrms!.name, "HRMS (People & Payroll)");
  });
});
