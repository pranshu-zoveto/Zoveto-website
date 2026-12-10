import Link from "next/link";
import { HOME_CONTAINER } from "@/lib/home-layout";

const FLOW = ["Sales order", "Stock reserved", "Warehouse picks", "Invoice posts"] as const;

const MODULES = [
  { name: "Inventory & Warehouse", sub: "Stock by location, batches, pick-pack-dispatch, barcode", href: "/inventory-management-software-india" },
  { name: "Sales & CRM", sub: "Leads, quotations, sales orders, follow-ups on WhatsApp", href: "/crm-software-india" },
  { name: "Purchase", sub: "Reorder-based requests, supplier compare, PO-GRN-invoice match", href: "/modules/procurement" },
  { name: "Finance & GST", sub: "GST invoices, e-invoice, e-way bill, ledger, GSTR-1/3B", href: "/gst-billing-software-india" },
  { name: "HR & Payroll", sub: "Attendance, leave, PF, ESI, PT, TDS, salary slips", href: "/hr-payroll-software-india" },
  { name: "Intelligence & Zovi", sub: "Owner dashboard, alerts, answers on WhatsApp", href: "/whatsapp" },
] as const;

/** Homepage "what's inside": one-record flow + six module cards (replaces intro, connects and static grid). */
export function HomeSystem() {
  return (
    <section id="the-system" aria-labelledby="system-heading" className="relative py-14 md:py-20">
      <div className={HOME_CONTAINER}>
        <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">The system</p>
        <div className="flex flex-col gap-6">
          <div className="min-w-0">
            <h2
              id="system-heading"
              className="text-balance text-[clamp(1.875rem,6.5vw,2.5rem)] font-semibold leading-[1.12] tracking-tight text-foreground"
            >
              One record. Every function.
            </h2>
            <p className="mt-4 max-w-[56ch] text-pretty text-base leading-relaxed text-muted sm:text-lg">
              Work that usually lives in Tally, Excel and WhatsApp runs in one system. Each step posts to the same
              record, so the next team sees what actually happened.
            </p>
          </div>
          <ol
            className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-2 text-sm font-semibold text-foreground"
            aria-label="How one order moves through Zoveto"
          >
            {FLOW.map((step, i) => (
              <li key={step} className="flex items-center gap-2">
                {i > 0 ? (
                  <span className="text-muted-2" aria-hidden>
                    →
                  </span>
                ) : null}
                <span className="rounded-full border border-border bg-white px-3 py-1.5">{step}</span>
              </li>
            ))}
          </ol>
        </div>

        <ul className="mt-8 grid grid-cols-2 gap-3 lg:mt-12 lg:grid-cols-3 lg:gap-4">
          {MODULES.map((m) => (
            <li key={m.name} className="min-w-0">
              <Link
                href={m.href}
                className="group flex h-full flex-col rounded-2xl border border-border bg-white p-4 transition sm:p-5 hover:border-blue/40 hover:shadow-sm"
              >
                <span className="text-[15px] font-semibold leading-snug text-foreground sm:text-[16px]">{m.name}</span>
                <span className="mt-1.5 text-[13px] leading-snug text-muted sm:text-[14px]">{m.sub}</span>
                <span className="mt-4 hidden text-[13px] font-medium text-blue opacity-80 group-hover:opacity-100 sm:inline">
                  Learn more →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default HomeSystem;
