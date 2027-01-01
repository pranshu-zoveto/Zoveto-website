"use client";

import { useState } from "react";
import { Check, Share } from "lucide-react";
import { HUB_SHARE_TEXT } from "@/lib/hub/content";
import { trackHub } from "@/lib/hub/track";

/** Shares the clean address, never the visitor's own campaign, so forwarded links aren't counted as scans. */
export function HubShareButton({ url }: { url: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  const share = async () => {
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title: "Zoveto", text: HUB_SHARE_TEXT, url });
        trackHub("hub_shared", { label: "native" });
        return;
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setState("copied");
      trackHub("hub_shared", { label: "copy" });
    } catch {
      setState("failed");
    }
    window.setTimeout(() => setState("idle"), 4000);
  };

  return (
    <span className="relative">
      <button
        type="button"
        onClick={share}
        className="inline-flex h-11 items-center gap-2 rounded-xl px-3 text-sm font-semibold text-foreground transition-colors duration-150 hover:bg-surface active:bg-surface-hover"
      >
        {state === "copied" ? <Check size={18} aria-hidden /> : <Share size={18} aria-hidden />}
        {state === "copied" ? "Link copied" : "Share"}
      </button>
      <span role="status" className="sr-only">
        {state === "copied" ? "Link copied" : ""}
      </span>
      {state === "failed" ? (
        <span role="alert" className="absolute right-0 top-full z-20 w-56 rounded-xl border border-border bg-card p-3 text-sm text-foreground shadow-card">
          Could not copy. The address is {url.replace("https://", "")}
        </span>
      ) : null}
    </span>
  );
}
