"use client";

import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { PPIC_STAGES } from "@/lib/ppic-stages";


const STEP_MS = 1500;
const HOLD_MS = 3500;

/** Animated PPIC order tracker: a sample order moving through the nine stages. Decorative; sample data. */
export function PpicTrackerDemo({ className, compact = false }: { className?: string; compact?: boolean }) {
  const [done, setDone] = useState(0); // number of completed stages
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setDone(6);
      return;
    }
    let timer: number | undefined;
    let running = false;
    const tick = (n: number) => {
      setDone(n);
      const next = n >= PPIC_STAGES.length ? 0 : n + 1;
      timer = window.setTimeout(() => tick(next), n >= PPIC_STAGES.length ? HOLD_MS : STEP_MS);
    };
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      tick(0);
      return () => window.clearTimeout(timer);
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting && !running) {
          running = true;
          tick(0);
        } else if (!e?.isIntersecting && running) {
          running = false;
          window.clearTimeout(timer);
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearTimeout(timer);
    };
  }, []);

  const pct = Math.round((done / PPIC_STAGES.length) * 100);
  const current = Math.min(done, PPIC_STAGES.length - 1);
  const finished = done >= PPIC_STAGES.length;

  return (
    <div ref={ref} className={cn("w-full max-w-[380px]", className)}>
      <div
        aria-hidden
        className="overflow-hidden rounded-2xl border border-border bg-white shadow-[0_24px_50px_-24px_rgba(15,23,42,0.35)]"
      >
        <div className="border-b border-border px-5 py-4">
          <div className="flex items-center justify-between gap-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">Order SO-2051</p>
            <span
              className={cn(
                "rounded-full px-2 py-0.5 text-[11px] font-semibold transition-colors",
                finished ? "bg-[#e8f7ee] text-[#11824b]" : "bg-[var(--blue-dim)] text-blue",
              )}
            >
              {finished ? "Dispatched" : PPIC_STAGES[current]!.name}
            </span>
          </div>
          <p className="mt-1 text-[15px] font-semibold text-foreground">Vitamin C face serum · 12,000 units</p>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-surface">
            <div className="h-full rounded-full bg-blue transition-[width] duration-700 ease-out" style={{ width: `${pct}%` }} />
          </div>
          <p className="mt-1.5 text-[12px] tabular-nums text-muted">
            {done} of {PPIC_STAGES.length} stages complete
          </p>
        </div>
        <ol className={cn("px-5", compact ? "py-3" : "py-4")}>
          {PPIC_STAGES.map((s, i) => {
            const isDone = i < done;
            const isCurrent = i === done && !finished;
            return (
              <li key={s.name} className="relative flex gap-3 pb-3 last:pb-0">
                {i < PPIC_STAGES.length - 1 ? (
                  <span
                    className={cn(
                      "absolute left-[9px] top-5 h-[calc(100%-12px)] w-px transition-colors duration-500",
                      isDone ? "bg-blue" : "bg-border",
                    )}
                  />
                ) : null}
                <span
                  className={cn(
                    "relative z-10 mt-0.5 flex h-[19px] w-[19px] shrink-0 items-center justify-center rounded-full border text-[10px] font-semibold transition-colors duration-500",
                    isDone && "border-blue bg-blue text-white",
                    isCurrent && "border-blue bg-white text-blue ring-4 ring-[var(--blue-dim)]",
                    !isDone && !isCurrent && "border-border bg-white text-muted-2",
                  )}
                >
                  {isDone ? <Check className="h-3 w-3" strokeWidth={3} /> : i + 1}
                </span>
                <div className="min-w-0">
                  <p
                    className={cn(
                      "text-[13.5px] font-semibold leading-tight transition-colors",
                      isDone || isCurrent ? "text-foreground" : "text-muted-2",
                    )}
                  >
                    {s.name}
                  </p>
                  {!compact || isCurrent ? (
                    <p
                      className={cn(
                        "mt-0.5 text-[12px] leading-snug transition-colors",
                        isDone || isCurrent ? "text-muted" : "text-muted-2/70",
                      )}
                    >
                      {s.detail}
                    </p>
                  ) : null}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
      <p className="mt-3 text-center text-[11px] text-muted-2">Sample order · demo product and figures</p>
      <p className="sr-only">
        Sample PPIC order moving through nine stages: planning, purchase, procurement, material testing, production,
        filling, packaging, finished goods and dispatch.
      </p>
    </div>
  );
}
