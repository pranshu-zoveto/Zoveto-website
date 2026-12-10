"use client";

import React from "react";
import Link from "next/link";
import { EARLY_ACCESS_CTA_HREF, EARLY_ACCESS_CTA_LABEL } from "@/lib/marketing-cta";

export function FinalCTASection() {
  return (
    <section
      id="cta"
      className="relative scroll-mt-24 overflow-hidden bg-gradient-to-b from-white to-[#f7f9fc] py-section-mobile text-center md:py-20"
    >
      <div className="container relative z-10 mx-auto max-w-content space-y-8 px-4 sm:px-6">
        <div>
          <h2 className="mx-auto mb-4 max-w-4xl text-balance text-[clamp(1.95rem,5vw,3.9rem)] font-bold leading-[1.08] tracking-tight text-foreground">
            Run the whole company on <span className="text-blue">one system</span>
          </h2>
          <p className="mx-auto max-w-2xl text-[15px] leading-relaxed text-muted sm:text-base md:text-lg">
            Request early access when your team is ready for a serious operating system. Qualified teams are reviewed
            manually before any workspace is opened.
          </p>
        </div>

        <div className="flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center sm:gap-4">
          <Link
            href={EARLY_ACCESS_CTA_HREF}
            className="inline-flex min-h-[52px] w-full items-center justify-center rounded-xl bg-blue px-8 py-4 text-[15px] font-semibold text-white transition hover:bg-blue/90 sm:w-auto sm:px-12"
          >
            {EARLY_ACCESS_CTA_LABEL}
          </Link>
          <Link
            href="/contact#demo"
            className="inline-flex min-h-[52px] w-full items-center justify-center rounded-xl border border-border bg-white px-8 py-4 text-[15px] font-semibold text-foreground transition hover:bg-surface sm:w-auto"
          >
            Book a 20-minute demo
          </Link>
        </div>
        <p className="text-sm text-muted">
          Or call / WhatsApp{" "}
          <a href="tel:+919217380146" className="font-medium text-foreground hover:text-blue">
            +91 92173 80146
          </a>{" "}
          · Mon–Fri, 10 AM–7 PM IST
        </p>

        {/* Trust micro-copy — visible on sm+ only, too cluttered on tiny screens */}
        <div className="hidden flex-wrap items-center justify-center gap-8 pt-2 sm:flex md:gap-12">
          {[
            { label: "Access", val: "Reviewed" },
            { label: "Onboarding", val: "Manual" },
            { label: "Fit check", val: "Required" },
          ].map((f) => (
            <div key={f.label} className="flex flex-col gap-1 text-xs font-medium uppercase tracking-wide text-muted-2">
              <span>{f.label}</span>
              <span className="font-semibold normal-case tracking-normal text-foreground">{f.val}</span>
            </div>
          ))}
        </div>
        {/* Mobile-only: single-line trust signal */}
        <p className="text-xs text-muted-2 sm:hidden">Reviewed access · Manual onboarding · Fit check required</p>
      </div>

      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" aria-hidden />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" aria-hidden />
    </section>
  );
}

export default FinalCTASection;
