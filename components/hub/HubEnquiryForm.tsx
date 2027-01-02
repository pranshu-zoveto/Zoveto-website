"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { HUB_INDUSTRIES } from "@/lib/hub/content";
import { HUB_ENQUIRY_TYPES, HUB_TRAP_FIELD, parseHubLead } from "@/lib/hub/lead";
import { hubAttribution, trackHub } from "@/lib/hub/track";
import { trackEvent } from "@/lib/tracking";

const field =
  "w-full min-h-[48px] rounded-xl border border-[var(--hub-field)] bg-card px-4 text-base text-foreground placeholder:text-muted transition-colors duration-150 focus:border-blue focus:outline-none focus:ring-2 focus:ring-blue/20 aria-[invalid=true]:border-red";

function Field({ id, label, optional, error, children }: { id: string; label: string; optional?: boolean; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-foreground">
        {label}
        {optional ? <span className="font-normal text-muted"> (optional)</span> : null}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-red">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function HubEnquiryForm({ phoneDisplay, phoneHref }: { phoneDisplay: string; phoneHref: string }) {
  const form = useRef<HTMLFormElement>(null);
  const done = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState<{ field: string | null; message: string } | null>(null);
  const [confirmation, setConfirmation] = useState("");

  useEffect(() => {
    const industry = hubAttribution().industry;
    const select = form.current?.elements.namedItem("industry");
    if (industry && select instanceof HTMLSelectElement) select.value = industry;
  }, []);
  useEffect(() => {
    if (status === "sent") done.current?.focus();
  }, [status]);

  const showError = (fieldName: string | null, message: string) => {
    setError({ field: fieldName, message });
    const el = fieldName ? form.current?.elements.namedItem(fieldName) : null;
    if (el instanceof HTMLElement) el.focus();
  };

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;
    const data = new FormData(e.currentTarget);
    const a = hubAttribution();
    const body = {
      ...Object.fromEntries(data.entries()),
      consent: data.get("consent") === "on",
      hubRef: a.ref,
      hubMedium: a.medium,
    };
    const check = parseHubLead(body);
    if (!check.ok) return showError(check.field, check.message);

    setError(null);
    setStatus("sending");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(25_000),
      });
      const reply = (await res.json().catch(() => null)) as { message?: string; field?: string; id?: string } | null;
      if (!res.ok || !reply?.id) {
        setStatus("idle");
        return showError(reply?.field ?? null, reply?.message ?? "Your enquiry was not sent. Please try again.");
      }
      setConfirmation(reply.message ?? "We received your enquiry.");
      setStatus("sent");
      trackHub("lead_submitted", { label: check.lead.enquiryType });
      trackEvent("contact_form_submit", { form: "hub_enquiry", enquiry_type: check.lead.enquiryType });
      trackEvent("generate_lead", { method: "hub_enquiry" });
    } catch {
      setStatus("idle");
      showError(null, "Your enquiry was not sent. Check your connection and try again. What you typed is still here.");
    }
  };

  if (status === "sent") {
    return (
      <div ref={done} tabIndex={-1} className="rounded-xl border border-border bg-surface p-6 outline-none">
        <p className="text-lg font-semibold text-foreground">Enquiry received</p>
        <p className="mt-2 text-base text-foreground">{confirmation}</p>
        <p className="mt-2 text-base text-muted">
          In a hurry? Call{" "}
          <a href={phoneHref} className="font-semibold text-blue" data-hub-event="phone_click" data-hub-label="after_enquiry">
            {phoneDisplay}
          </a>
          .
        </p>
      </div>
    );
  }

  const err = (name: string) => (error?.field === name ? error.message : undefined);
  const aria = (name: string) =>
    error?.field === name ? { "aria-invalid": true as const, "aria-describedby": `enquiry-${name}-error` } : {};

  return (
    <form ref={form} onSubmit={submit} noValidate className="grid gap-5 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <Field id="enquiry-enquiryType" label="What is it about?" error={err("enquiryType")}>
          <select id="enquiry-enquiryType" name="enquiryType" defaultValue="sales" className={field} {...aria("enquiryType")}>
            {HUB_ENQUIRY_TYPES.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
        </Field>
      </div>
      <Field id="enquiry-fullName" label="Your name" error={err("fullName")}>
        <input id="enquiry-fullName" name="fullName" autoComplete="name" required maxLength={200} className={field} {...aria("fullName")} />
      </Field>
      <Field id="enquiry-organization" label="Company" error={err("organization")}>
        <input id="enquiry-organization" name="organization" autoComplete="organization" required maxLength={200} className={field} {...aria("organization")} />
      </Field>
      <Field id="enquiry-email" label="Work email" error={err("email")}>
        <input id="enquiry-email" name="email" type="email" inputMode="email" autoComplete="email" required maxLength={254} className={field} {...aria("email")} />
      </Field>
      <Field id="enquiry-phone" label="Phone" optional error={err("phone")}>
        <input id="enquiry-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" maxLength={40} className={field} {...aria("phone")} />
      </Field>
      <div className="sm:col-span-2">
        <Field id="enquiry-industry" label="Industry" optional>
          <select id="enquiry-industry" name="industry" defaultValue="" className={field}>
            <option value="">Choose one</option>
            {HUB_INDUSTRIES.map((i) => (
              <option key={i.slug} value={i.slug}>
                {i.label}
              </option>
            ))}
          </select>
        </Field>
      </div>
      <div className="sm:col-span-2">
        <Field id="enquiry-message" label="What do you need?" optional>
          <textarea id="enquiry-message" name="message" rows={3} maxLength={4000} className={`${field} min-h-[96px] resize-y py-3`} />
        </Field>
      </div>
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <input name={HUB_TRAP_FIELD} tabIndex={-1} autoComplete="off" />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="enquiry-consent" className="flex cursor-pointer items-start gap-3 py-1 text-sm leading-relaxed text-foreground">
          <input id="enquiry-consent" name="consent" type="checkbox" className="mt-0.5 h-5 min-h-0 w-5 shrink-0 accent-[var(--blue)]" {...aria("consent")} />
          <span>
            Zoveto may use these details to reply to me, as described in the{" "}
            <a href="/privacy" target="_blank" rel="noopener" className="font-semibold text-blue underline underline-offset-2">
              privacy policy
            </a>
            .
          </span>
        </label>
        {err("consent") ? (
          <p id="enquiry-consent-error" className="mt-1.5 text-sm text-red">
            {err("consent")}
          </p>
        ) : null}
      </div>
      <div className="sm:col-span-2">
        {error && !error.field ? (
          <p role="alert" className="mb-4 rounded-xl border border-red bg-[var(--danger-dim)] px-4 py-3 text-sm text-red">
            {error.message}
          </p>
        ) : null}
        <span role="status" className="sr-only">
          {status === "sending" ? "Sending your enquiry" : error?.field ? error.message : ""}
        </span>
        <button
          type="submit"
          aria-disabled={status === "sending"}
          className="min-h-[52px] w-full rounded-xl bg-[var(--hub-jade)] px-6 text-base font-semibold text-[var(--hub-on-jade)] transition-colors duration-150 hover:bg-blue-hover aria-disabled:cursor-progress aria-disabled:opacity-70 sm:w-auto"
        >
          {status === "sending" ? "Sending" : "Send enquiry"}
        </button>
      </div>
    </form>
  );
}
