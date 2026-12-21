/**
 * Meta Pixel helpers. `window.fbq` exists only after marketing consent
 * (see components/tracking/ConditionalMetaPixelLoader.tsx), so every call here is a
 * safe no-op without consent.
 */

type FbqParams = Record<string, string | number | boolean>;

declare global {
  interface Window {
    fbq?: ((...args: unknown[]) => void) & { queue?: unknown[]; loaded?: boolean };
    _fbq?: unknown;
  }
}

/**
 * Site events that mean a real lead was captured. Each maps to one Meta standard "Lead".
 * `generate_lead` is deliberately absent: DemoBookingForm fires it alongside
 * `demo_request_submit`, so listing both would send two Leads per submission.
 */
export const META_LEAD_SOURCE_EVENTS: ReadonlySet<string> = new Set([
  "demo_request_submit",
  "contact_form_submit",
]);

/** Lead params for a site event, or null when the event is not a lead. No personal data. */
export function metaLeadParamsFor(
  eventName: string,
  params: Record<string, unknown> = {},
): FbqParams | null {
  if (!META_LEAD_SOURCE_EVENTS.has(eventName)) return null;
  const form = typeof params.form === "string" && params.form ? params.form : eventName;
  return { content_name: form, content_category: "lead_form" };
}

export function metaTrack(standardEvent: string, params?: FbqParams): void {
  if (typeof window === "undefined" || typeof window.fbq !== "function") return;
  if (params) window.fbq("track", standardEvent, params);
  else window.fbq("track", standardEvent);
}

/** Called from `trackEvent` for every site event; sends Meta "Lead" for lead events only. */
export function maybeTrackMetaLead(eventName: string, params: Record<string, unknown> = {}): void {
  const leadParams = metaLeadParamsFor(eventName, params);
  if (leadParams) metaTrack("Lead", leadParams);
}
