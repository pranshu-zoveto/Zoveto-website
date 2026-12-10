"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { createLead } from "@/lib/api";
import { trackMarketingEvent } from "@/lib/tracking";
import { FormToast } from "@/components/ui/FormToast";

type FooterNewsletterProps = {
  inputId?: string;
  /** Editorial = light grey pill + white subscribe (site-wide footer). */
  variant?: "default" | "editorial";
};

export function FooterNewsletter({ inputId = "footer-newsletter-email", variant = "default" }: FooterNewsletterProps) {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<{ kind: "success" | "error"; message: string } | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const normalizedEmail = email.trim().toLowerCase();
    if (!normalizedEmail) return;

    setIsSubmitting(true);
    setStatus(null);
    try {
      await createLead({
        firstName: "Product Updates",
        lastName: "Subscriber",
        email: normalizedEmail,
        company: "Website product updates",
        message: "Requested updates and early access from footer form.",
        source: "footer_product_updates",
      });
      setEmail("");
      trackMarketingEvent("newsletter_signup", {
        form: "footer_product_updates",
        variant,
      });
      setStatus({
        kind: "success",
        message: "You are in. We will send product updates and early-access invites.",
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : "Subscription failed. Please try again.";
      setStatus({ kind: "error", message });
    } finally {
      setIsSubmitting(false);
    }
  }

  const isEditorial = variant === "editorial";

  return (
    <div className={cn(isEditorial ? "max-w-xl" : "max-w-xl lg:max-w-lg")}>
      <FormToast
        open={status?.kind === "success"}
        title="Subscribed"
        message="Your email was sent to info@zoveto.com. We will send product updates and early-access notes."
        onClose={() => setStatus(null)}
      />
      <FormToast
        open={status?.kind === "error"}
        tone="error"
        title="Could not subscribe"
        message={status?.message ?? "Please try again."}
        onClose={() => setStatus(null)}
      />
      <div
        className={cn(
          isEditorial
            ? "mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted"
            : "mb-4 font-mono-geist text-[11px] font-medium uppercase tracking-[0.18em] text-muted-2"
        )}
      >
        Product updates
      </div>
      <form
        onSubmit={handleSubmit}
        className={cn(
          "flex items-center gap-2 rounded-xl border",
          isEditorial
            ? "max-w-sm border-border bg-white px-2 py-1.5"
            : "border-border bg-surface px-3 py-2"
        )}
      >
        <label htmlFor={inputId} className="sr-only">
          Email address
        </label>
        <input
          id={inputId}
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder={isEditorial ? "Work email" : "Enter your work email"}
          value={email}
          disabled={isSubmitting}
          onChange={(e) => setEmail(e.target.value)}
          className={cn(
            "min-w-0 flex-1 bg-transparent px-1 outline-none placeholder:font-normal placeholder:tracking-normal",
            isEditorial ? "py-1.5 text-[13px]" : "py-2 text-sm",
            isEditorial
              ? "text-neutral-950 placeholder:text-neutral-500"
              : "text-foreground placeholder:text-muted-2"
          )}
        />
        <button
          type="submit"
          disabled={isSubmitting}
          className={cn(
            "shrink-0 rounded-lg border font-medium transition-colors",
            isEditorial
              ? "border-border bg-neutral-50 px-3 py-1.5 text-[13px] text-neutral-950 hover:bg-neutral-100 disabled:cursor-not-allowed disabled:opacity-60"
              : "border-border bg-card px-4 py-2 text-sm text-foreground hover:bg-surface disabled:cursor-not-allowed disabled:opacity-60"
          )}
        >
          {isSubmitting ? "Saving..." : "Get updates"}
        </button>
      </form>
      <p
        className={cn(
          isEditorial ? "mt-2 text-[12px] leading-relaxed" : "mt-2.5 text-xs leading-relaxed",
          status?.kind === "success"
            ? isEditorial
              ? "text-neutral-800"
              : "text-green"
            : status?.kind === "error"
              ? "text-red"
              : isEditorial
                ? "text-muted"
                : "text-muted-2"
        )}
      >
        {status?.message ?? (isEditorial ? "Release notes and early-access invites. No spam." : "Product updates, release notes, and early-access invites. No spam.")}
      </p>
    </div>
  );
}

export default FooterNewsletter;
