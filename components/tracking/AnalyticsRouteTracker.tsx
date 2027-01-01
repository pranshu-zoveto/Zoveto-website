"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { hasAnalyticsConsent, readConsentClient } from "@/lib/cookieConsent";
import { HUB_PATH } from "@/lib/hub/campaigns";
import { trackEvent } from "@/lib/tracking";

/**
 * Emits GA4 page_view events on route updates.
 * Safe no-op when gtag is unavailable or consent is not granted.
 */
export function AnalyticsRouteTracker() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") return;
    const search = window.location.search || "";
    const pagePath = search ? `${pathname}${search}` : pathname;

    const page = { page_title: document.title, page_location: window.location.href, page_path: pagePath };

    // The hub sends no identified page view without consent. Not answered yet: wait in dataLayer, which Google
    // tags read only after consent. Declined: nothing. hub_view counts the visit (lib/hub/track.ts).
    const consent = readConsentClient();
    if (pathname === HUB_PATH && !hasAnalyticsConsent(consent)) {
      if (!consent) {
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push(["event", "page_view", page]);
      }
      return;
    }

    trackEvent("page_view", page);
  }, [pathname]);

  return null;
}

export default AnalyticsRouteTracker;
