import Link from "next/link";
import { HOME_CONTAINER } from "@/lib/home-layout";

const STEPS = [
  {
    title: "Fit check with a founder",
    body: "A 20-minute walkthrough on one real workflow from your business. We say clearly if Zoveto is not the right fit.",
  },
  {
    title: "Go live on one workflow",
    body: "Load items, customers and opening stock, then run one flow end to end, usually order to dispatch to invoice.",
  },
  {
    title: "Add the rest as you grow",
    body: "Turn on purchase, finance, HR or Zovi on WhatsApp when you are ready. No second migration, same record.",
  },
] as const;

/** Compact "how to start" + pricing pointer (replaces the long how-it-works and pricing sections on home). */
export function HomeHowToStart() {
  return (
    <section id="how-it-works" aria-labelledby="start-heading" className="relative scroll-mt-24 py-14 md:py-20">
      <div className={HOME_CONTAINER}>
        <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">How to start</p>
        <h2
          id="start-heading"
          className="max-w-[24ch] text-balance text-[clamp(1.875rem,6.5vw,2.5rem)] font-semibold leading-[1.12] tracking-tight text-foreground"
        >
          Start small. Go live one workflow at a time.
        </h2>

        <ol className="mt-10 grid gap-4 md:grid-cols-3 lg:mt-12">
          {STEPS.map((s, i) => (
            <li key={s.title} className="min-w-0 rounded-2xl border border-border bg-white p-6">
              <span className="font-mono-geist text-xs font-semibold text-blue">0{i + 1}</span>
              <h3 className="mt-2 text-[17px] font-semibold tracking-tight text-foreground">{s.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{s.body}</p>
            </li>
          ))}
        </ol>

        <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-blue/15 bg-blue-light/40 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <p className="text-[17px] font-semibold text-foreground">Modular pricing, 15-day free trial</p>
            <p className="mt-1 text-[15px] text-muted">
              Pay only for the modules you use, or save with a bundle. Prices are per month, excluding GST.
            </p>
          </div>
          <Link
            href="/pricing"
            className="inline-flex min-h-[48px] shrink-0 items-center justify-center rounded-xl border border-border bg-white px-6 text-[15px] font-semibold text-foreground transition hover:bg-surface"
          >
            See pricing →
          </Link>
        </div>
      </div>
    </section>
  );
}

export default HomeHowToStart;
