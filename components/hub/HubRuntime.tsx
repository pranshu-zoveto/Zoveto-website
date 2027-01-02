"use client";

import { useEffect } from "react";
import { CONSENT_CHANGED_EVENT, readConsentClient } from "@/lib/cookieConsent";
import { HUB_LINKS } from "@/lib/hub/content";
import { hubUtm } from "@/lib/hub/campaigns";
import { hubAttribution, isHubEvent, trackHub } from "@/lib/hub/track";
import { persistUtmIfPresent } from "@/lib/utm";

/** Pages with a form: the campaign travels in the address, so it survives without storing anything. */
const CARRY_CAMPAIGN_TO = ["/contact", "/signup"];

/**
 * The page is plain server HTML and works without this. It adds: campaign on form links, the visitor's
 * industry marked, click tracking for anything with data-hub-event, and the phone action bar.
 */
export function HubRuntime() {
  useEffect(() => {
    const a = hubAttribution();
    const root = document.getElementById("hub");
    if (!root) return;

    trackHub("hub_view");

    if (a.medium !== "direct") {
      const utm = hubUtm(a);
      root.querySelectorAll<HTMLAnchorElement>("a[href^='/']").forEach((link) => {
        const url = new URL(link.getAttribute("href")!, window.location.origin);
        if (!CARRY_CAMPAIGN_TO.includes(url.pathname)) return;
        for (const [k, v] of Object.entries(utm)) url.searchParams.set(k, v);
        link.setAttribute("href", `${url.pathname}${url.search}${url.hash}`);
      });
    }
    if (a.medium === "qr") {
      root.querySelectorAll<HTMLAnchorElement>("a[data-hub-whatsapp]").forEach((link) => {
        link.href = HUB_LINKS.whatsapp;
      });
    }

    // persistUtmIfPresent checks consent itself, so calling it again after a choice is enough.
    const remember = () => {
      if (a.medium !== "direct") persistUtmIfPresent(new URLSearchParams(hubUtm(a)));
    };
    remember();

    if (a.industry) {
      root.querySelector(`a[data-industry="${a.industry}"]`)?.setAttribute("data-yours", "");
    }

    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>("[data-hub-event]");
      const name = el?.dataset.hubEvent;
      if (el && isHubEvent(name)) trackHub(name, el.dataset.hubLabel ? { label: el.dataset.hubLabel } : {});
    };
    root.addEventListener("click", onClick);

    // Action bar: only once the main buttons are gone, never over the contact section or an unanswered cookie question.
    const bar = document.getElementById("hub-bar");
    const main = document.getElementById("hub-actions");
    const contact = document.getElementById("contact");
    let past = false;
    let atContact = false;
    const paint = () => {
      const show = past && !atContact && readConsentClient() !== null;
      if (!bar) return;
      bar.dataset.show = String(show);
      bar.inert = !show;
    };
    const io = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === main) past = !entry.isIntersecting && entry.boundingClientRect.top < 0;
        if (entry.target === contact) atContact = entry.isIntersecting;
      }
      paint();
    });
    if (main) io.observe(main);
    if (contact) io.observe(contact);
    const onConsent = () => {
      remember();
      paint();
    };
    window.addEventListener(CONSENT_CHANGED_EVENT, onConsent);
    paint();

    return () => {
      root.removeEventListener("click", onClick);
      window.removeEventListener(CONSENT_CHANGED_EVENT, onConsent);
      io.disconnect();
    };
  }, []);

  return null;
}
