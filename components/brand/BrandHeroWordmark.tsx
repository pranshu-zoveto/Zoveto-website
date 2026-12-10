import React from "react";
import { cn } from "@/lib/utils";

type BrandHeroWordmarkProps = {
  as?: "h1" | "h2";
  className?: string;
  /** Smaller mark so the value-prop sentence can lead the hero. */
  compact?: boolean;
};

/** Master brand headline: ZOVETO + solid signature blue dot only (no typographic period). */
export function BrandHeroWordmark({ as: Tag = "h2", className, compact = false }: BrandHeroWordmarkProps) {
  return (
    <Tag
      aria-label="Zoveto"
      className={cn(
        "flex flex-wrap items-baseline justify-center gap-x-[0.14em] gap-y-0 text-center font-semibold tracking-[-0.05em]",
        compact
          ? "text-[clamp(1.65rem,4.6vw,3rem)] leading-[0.98]"
          : "text-[clamp(2.75rem,9.2vw,6rem)] leading-[0.98]",
        className
      )}
    >
      <span
        aria-hidden
        className={cn(
          "inline-block shrink-0 rounded-full opacity-0",
          "h-[0.3em] w-[0.3em] min-h-[11px] min-w-[11px] max-h-[22px] max-w-[22px]",
        )}
      />
      <span className="select-none text-[#000000]">ZOVETO</span>
      <span
        aria-hidden
        className={cn(
          "inline-block shrink-0 rounded-full bg-blue",
          "h-[0.3em] w-[0.3em] min-h-[11px] min-w-[11px] max-h-[22px] max-w-[22px]",
          "translate-y-[-0.42em] shadow-[0_0_0_2px_rgba(0,113,227,0.16)]"
        )}
      />
    </Tag>
  );
}
