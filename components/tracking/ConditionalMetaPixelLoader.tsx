"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { CONSENT_CHANGED_EVENT, hasMarketingConsent, readConsentClient } from "@/lib/cookieConsent";
import { getMetaPixelId } from "@/lib/meta-pixel-id";

const FBQ_SCRIPT_ID = "zoveto-meta-pixel";

/**
 * Loads the Meta Pixel after marketing consent and sends PageView on every route change.
 * Withdrawing consent calls fbq('consent','revoke') so no further events are sent.
 * Lead events are sent from `trackEvent` (lib/meta-pixel.ts).
 */
export function ConditionalMetaPixelLoader() {
  const pathname = usePathname();
  const [enabled, setEnabled] = useState(false);
  const initialised = useRef(false);

  useEffect(() => {
    function sync() {
      setEnabled(hasMarketingConsent(readConsentClient()));
    }
    sync();
    window.addEventListener(CONSENT_CHANGED_EVENT, sync);
    return () => window.removeEventListener(CONSENT_CHANGED_EVENT, sync);
  }, []);

  useEffect(() => {
    const pixelId = getMetaPixelId();
    if (!enabled || !pixelId) {
      if (typeof window.fbq === "function") window.fbq("consent", "revoke");
      return;
    }
    if (!initialised.current) {
      if (typeof window.fbq !== "function") {
        // Meta's standard base code, minus the auto PageView (sent below per route).
        const q: unknown[] = [];
        const fbq = function (...args: unknown[]) {
          const self = fbq as typeof fbq & { callMethod?: (...a: unknown[]) => void };
          if (self.callMethod) self.callMethod(...args);
          else q.push(args);
        } as NonNullable<Window["fbq"]> & Record<string, unknown>;
        fbq.queue = q;
        fbq.push = fbq;
        fbq.loaded = true;
        fbq.version = "2.0";
        window.fbq = fbq;
        if (!window._fbq) window._fbq = fbq;
      }
      if (!document.getElementById(FBQ_SCRIPT_ID)) {
        const s = document.createElement("script");
        s.id = FBQ_SCRIPT_ID;
        s.async = true;
        s.src = "https://connect.facebook.net/en_US/fbevents.js";
        document.head.appendChild(s);
      }
      window.fbq!("init", pixelId);
      initialised.current = true;
    }
    window.fbq!("consent", "grant");
  }, [enabled]);

  useEffect(() => {
    if (!enabled || !initialised.current || typeof window.fbq !== "function") return;
    window.fbq("track", "PageView");
  }, [enabled, pathname]);

  return null;
}

export default ConditionalMetaPixelLoader;
