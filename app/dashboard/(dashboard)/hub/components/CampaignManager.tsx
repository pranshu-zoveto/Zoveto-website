"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Download } from "lucide-react";
import { DEFAULT_HUB_CAMPAIGNS, HUB_INDUSTRY_KEYS, hubQrUrl, type HubCampaign } from "@/lib/hub/campaigns";
import { addCampaign, removeCampaign } from "../actions";

/** Mirrors QR_PRESETS in lib/hub/qr.ts, which can't be imported here (server only). lib/hub.test.ts compares them. */
export const PRESET_OPTIONS = [
  { value: "visiting-card", label: "Visiting card, 25 mm" },
  { value: "brochure", label: "Brochure, 35 mm" },
  { value: "standee", label: "Exhibition standee, 180 mm" },
  { value: "office", label: "Office display, 120 mm" },
  { value: "presentation", label: "Presentation slide" },
] as const;

const input = "w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-zinc-100 focus:border-zinc-400 focus:outline-none";

export function CampaignManager({ campaigns }: { campaigns: HubCampaign[] }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [selected, setSelected] = useState(campaigns[0]?.ref ?? "business-card");
  const [preset, setPreset] = useState<string>("visiting-card");
  const [form, setForm] = useState({ ref: "", label: "", industry: "" });
  const [message, setMessage] = useState<{ bad: boolean; text: string } | null>(null);

  const current = campaigns.find((c) => c.ref === selected) ?? campaigns[0]!;
  const qr = (format: string, show = false) => {
    const q = new URLSearchParams({ ref: current.ref, preset, format });
    if (current.industry) q.set("industry", current.industry);
    if (show) q.set("show", "1");
    return `/dashboard/hub/qr?${q}`;
  };

  const add = () =>
    start(async () => {
      const r = await addCampaign(form);
      if (!r.ok) return setMessage({ bad: true, text: r.message });
      setMessage({ bad: false, text: `${form.label} added.` });
      setSelected(form.ref.trim().toLowerCase());
      setForm({ ref: "", label: "", industry: "" });
      router.refresh();
    });
  const remove = (ref: string) =>
    start(async () => {
      const r = await removeCampaign(ref);
      setMessage(r.ok ? { bad: false, text: "Removed from the list. Printed codes still work." } : { bad: true, text: r.message });
      router.refresh();
    });

  return (
    <section className="mt-12 border-t border-zinc-800 pt-8" aria-labelledby="qr-title">
      <h2 id="qr-title" className="text-lg font-semibold text-zinc-100">QR codes</h2>
      <div className="mt-4 grid gap-10 md:grid-cols-[minmax(0,1fr)_300px]">
        <div className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-sm text-zinc-300">
              <span className="mb-1.5 block">Campaign</span>
              <select className={input} value={current.ref} onChange={(e) => setSelected(e.target.value)}>
                {campaigns.map((c) => (
                  <option key={c.ref} value={c.ref}>
                    {c.label}
                  </option>
                ))}
              </select>
            </label>
            <label className="text-sm text-zinc-300">
              <span className="mb-1.5 block">Use</span>
              <select className={input} value={preset} onChange={(e) => setPreset(e.target.value)}>
                {PRESET_OPTIONS.map((p) => (
                  <option key={p.value} value={p.value}>
                    {p.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <p className="break-all text-sm text-zinc-400">{hubQrUrl(current.ref, current.industry)}</p>
          <div className="flex flex-wrap gap-3">
            {["pdf", "svg", "png"].map((f) => (
              <a key={f} href={qr(f)} className="inline-flex items-center gap-2 rounded-lg bg-zinc-100 px-4 text-sm font-semibold text-zinc-900 hover:bg-white">
                <Download size={16} aria-hidden /> {f.toUpperCase()}
              </a>
            ))}
            {DEFAULT_HUB_CAMPAIGNS.some((c) => c.ref === current.ref) ? null : (
              <button type="button" disabled={pending} onClick={() => remove(current.ref)} className="rounded-lg border border-zinc-700 px-4 text-sm text-zinc-300 hover:text-zinc-100">
                Remove from list
              </button>
            )}
          </div>
          <p className="max-w-prose text-sm text-zinc-400">
            Print in solid black on white and keep the white border. Scan a printed proof with an iPhone and an Android phone before a full run.
          </p>

          <form
            className="grid gap-4 border-t border-zinc-800 pt-6 sm:grid-cols-2"
            onSubmit={(e) => {
              e.preventDefault();
              add();
            }}
          >
            <h3 className="font-semibold text-zinc-100 sm:col-span-2">New campaign</h3>
            <label className="text-sm text-zinc-300">
              <span className="mb-1.5 block">Name</span>
              <input className={input} value={form.label} maxLength={80} required placeholder="Delhi expo 2027" onChange={(e) => setForm({ ...form, label: e.target.value })} />
            </label>
            <label className="text-sm text-zinc-300">
              <span className="mb-1.5 block">Code in the link</span>
              <input className={input} value={form.ref} maxLength={40} required placeholder="delhi-expo-2027" onChange={(e) => setForm({ ...form, ref: e.target.value })} />
            </label>
            <label className="text-sm text-zinc-300">
              <span className="mb-1.5 block">Open this industry first</span>
              <select className={input} value={form.industry} onChange={(e) => setForm({ ...form, industry: e.target.value })}>
                <option value="">None</option>
                {Object.keys(HUB_INDUSTRY_KEYS).map((k) => (
                  <option key={k} value={k}>
                    {k}
                  </option>
                ))}
              </select>
            </label>
            <div className="flex items-end">
              <button type="submit" disabled={pending} className="rounded-lg bg-zinc-100 px-4 text-sm font-semibold text-zinc-900 hover:bg-white disabled:opacity-60">
                {pending ? "Saving" : "Add campaign"}
              </button>
            </div>
          </form>
          <p role="status" className={`text-sm ${message?.bad ? "text-red-400" : "text-zinc-300"}`}>
            {message?.text}
          </p>
        </div>
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img key={qr("svg", true)} src={qr("svg", true)} alt={`QR code for ${current.label}`} width={300} height={300} className="w-full rounded-lg bg-white" />
        </div>
      </div>
    </section>
  );
}
