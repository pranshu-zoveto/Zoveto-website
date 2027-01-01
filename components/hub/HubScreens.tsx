"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { ArrowRight, Maximize2 } from "lucide-react";
import { HubDialog } from "@/components/hub/HubDialog";
import { HUB_SCREENS } from "@/lib/hub/content";
import { trackHub } from "@/lib/hub/track";
import { cn } from "@/lib/utils";

/** Real product screens, always shown whole. Opening one shows it at reading size, to pan and pinch. */
export function HubScreens() {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const screen = HUB_SCREENS[active]!;

  const select = (i: number, focus = false) => {
    const next = (i + HUB_SCREENS.length) % HUB_SCREENS.length;
    setActive(next);
    const tab = tabs.current[next];
    if (focus) tab?.focus({ preventScroll: true });
    tab?.parentElement?.scrollTo({ left: tab.offsetLeft - 20, behavior: "smooth" });
    trackHub("product_explore", { label: HUB_SCREENS[next]!.id });
  };
  const onKey = (e: KeyboardEvent) => {
    const to = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: HUB_SCREENS.length - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    select(to, true);
  };

  return (
    <div>
      <div
        role="tablist"
        aria-label="Product screens"
        onKeyDown={onKey}
        className="relative -mx-5 flex gap-6 overflow-x-auto border-b border-border px-5 [scrollbar-width:none] sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {HUB_SCREENS.map((s, i) => (
          <button
            key={s.id}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`screen-tab-${s.id}`}
            aria-selected={i === active}
            aria-controls="screen-panel"
            tabIndex={i === active ? 0 : -1}
            onClick={() => select(i)}
            className={cn(
              "-mb-px h-12 shrink-0 border-b-2 text-[15px] font-semibold transition-colors duration-150 focus-visible:outline-offset-[-2px]",
              i === active ? "border-blue text-foreground" : "border-transparent text-muted hover:text-foreground",
            )}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div role="tabpanel" id="screen-panel" aria-labelledby={`screen-tab-${screen.id}`} tabIndex={-1} className="pt-5">
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={`Enlarge the ${screen.label.toLowerCase()} screen`}
          className="block w-full cursor-zoom-in overflow-hidden rounded-xl border border-border bg-surface transition-colors duration-150 hover:border-[var(--border-strong)]"
        >
          <span className="flex aspect-[2000/1178] w-full items-center">
            <Image
              key={screen.id}
              src={screen.src}
              alt={screen.alt}
              width={screen.width}
              height={screen.height}
              sizes="(min-width: 1024px) 680px, 100vw"
              className="h-auto w-full motion-safe:animate-in motion-safe:fade-in motion-safe:duration-200"
            />
          </span>
        </button>
        <p className="mt-4 max-w-[52ch] text-base text-foreground">{screen.text}</p>
        <div className="flex flex-wrap items-center gap-x-6">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex h-11 items-center gap-2 text-[15px] font-semibold text-foreground hover:text-blue"
          >
            <Maximize2 size={16} aria-hidden /> Enlarge screen
          </button>
          <a
            href={screen.href}
            className="group inline-flex h-11 items-center gap-1.5 text-[15px] font-semibold text-blue hover:text-blue-hover"
            data-hub-event="product_explore"
            data-hub-label={screen.href}
          >
            {screen.hrefLabel}
            <ArrowRight size={16} aria-hidden className="transition-transform duration-150 motion-safe:group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>

      <HubDialog open={open} onClose={() => setOpen(false)} title={screen.label}>
        <div className="min-h-0 flex-1 overflow-auto overscroll-contain bg-surface" tabIndex={0} role="region" aria-label={`${screen.label} screen, scroll to see all of it`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={screen.src} alt={screen.alt} width={screen.width} height={screen.height} className="mx-auto block h-auto max-w-none" style={{ width: `max(100%, ${Math.min(screen.width, 1100)}px)` }} />
        </div>
        <p className="shrink-0 border-t border-border px-5 py-3 text-sm text-muted">
          Real product screen with demonstration data.<span className="lg:hidden"> Drag to see all of it.</span>
        </p>
      </HubDialog>
    </div>
  );
}
