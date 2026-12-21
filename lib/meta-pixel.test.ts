import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import { META_LEAD_SOURCE_EVENTS, metaLeadParamsFor } from "./meta-pixel";
import { DEFAULT_META_PIXEL_ID, getMetaPixelId } from "./meta-pixel-id";

const read = (p: string) => fs.readFileSync(path.join(process.cwd(), p), "utf8");

describe("Meta Pixel", () => {
  it("uses the zoveto.os ZOVETO dataset by default", () => {
    assert.equal(DEFAULT_META_PIXEL_ID, "3987084111434862");
    if (!process.env.NEXT_PUBLIC_META_PIXEL_ID) assert.equal(getMetaPixelId(), "3987084111434862");
  });

  it("maps lead-form events to one Lead each, without personal data", () => {
    assert.deepEqual(metaLeadParamsFor("demo_request_submit", { form: "demo_booking_form", role: "owner" }), {
      content_name: "demo_booking_form",
      content_category: "lead_form",
    });
    assert.deepEqual(metaLeadParamsFor("contact_form_submit"), {
      content_name: "contact_form_submit",
      content_category: "lead_form",
    });
    assert.equal(metaLeadParamsFor("generate_lead"), null, "generate_lead would double-count demo leads");
    assert.equal(metaLeadParamsFor("page_view"), null);
    assert.equal(META_LEAD_SOURCE_EVENTS.size, 2);
  });

  it("is wired into trackEvent, the consent-gated loader and the CSP", () => {
    assert.match(read("lib/tracking.ts"), /maybeTrackMetaLead\(eventName, safeParams\)/);
    const loader = read("components/tracking/ConditionalMetaPixelLoader.tsx");
    assert.match(loader, /hasMarketingConsent/);
    assert.match(loader, /consent", "revoke"/);
    assert.match(read("components/layout/SiteChromeClients.tsx"), /<ConditionalMetaPixelLoader \/>/);
    const cfg = read("next.config.mjs");
    assert.match(cfg, /script-src[^`]*https:\/\/connect\.facebook\.net/);
    assert.match(cfg, /connect-src[^`]*https:\/\/www\.facebook\.com/);
  });
});
