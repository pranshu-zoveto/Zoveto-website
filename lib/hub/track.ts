"use client";

/**
 * Hub analytics, on top of the site's own trackEvent (GA4, Meta and the TrackingEvent table).
 *
 * Consent decides what is sent:
 *  - analytics accepted: the normal site event, with campaign fields.
 *  - not answered yet:   the event waits in dataLayer (Google tags only load after consent) and one
 *                        first-party count goes to /api/track with no visitor ID and nothing stored on the device.
 *  - analytics declined: nothing.
 */
import { hasAnalyticsConsent, readConsentClient } from "@/lib/cookieConsent";
import { HUB_PATH, hubUtm, parseHubAttribution, type HubAttribution } from "@/lib/hub/campaigns";
import { trackEvent } from "@/lib/tracking";

export const HUB_EVENTS = [
  "hub_view",
  "demo_booking_click",
  "demo_booking_completed",
  "whatsapp_click",
  "phone_click",
  "email_click",
  "product_explore",
  "industry_selected",
  "video_play",
  "brochure_download",
  "resource_open",
  "pricing_click",
  "trial_click",
  "website_click",
  "directions_click",
  "vcard_download",
  "social_click",
  "lead_submitted",
  "hub_shared",
] as const;
export type HubEvent = (typeof HUB_EVENTS)[number];

export function isHubEvent(value: string | undefined): value is HubEvent {
  return !!value && (HUB_EVENTS as readonly string[]).includes(value);
}

let current: HubAttribution | null = null;
/** Attribution for this page load. Kept in memory only. */
export function hubAttribution(): HubAttribution {
  current ??= parseHubAttribution(new URLSearchParams(window.location.search));
  return current;
}

export function trackHub(event: HubEvent, detail: Record<string, string> = {}): void {
  const a = hubAttribution();
  const params = {
    ...detail,
    ...hubUtm(a),
    ...(a.industry ? { entry_industry: a.industry } : {}),
    page_path: HUB_PATH,
    page_location: `${window.location.origin}${HUB_PATH}`,
  };
  const consent = readConsentClient();
  if (hasAnalyticsConsent(consent)) {
    trackEvent(event, params);
    return;
  }
  if (consent) return;

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(["event", event, params]);
  const internal = process.env.NODE_ENV === "production" || process.env.NEXT_PUBLIC_ENABLE_INTERNAL_TRACKING === "1";
  if (!internal) return;
  void fetch("/api/track", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ eventName: event, ...params }),
    keepalive: true,
  }).catch(() => {
    /* counting must never break the page */
  });
}
