"use client";

export function HubCookieButton() {
  return (
    <button
      type="button"
      className="inline-flex h-11 items-center hover:text-foreground"
      onClick={() => window.dispatchEvent(new CustomEvent("zoveto-open-cookie-settings"))}
    >
      Cookie settings
    </button>
  );
}
