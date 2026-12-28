// /app/blog/_posts/erp-implementation-checklist.tsx

import React from "react";
import Link from "next/link";

const PHASES: { title: string; when: string; items: string[] }[] = [
  {
    title: "1. Decide what you are fixing",
    when: "Before you sign",
    items: [
      "Write down the one loop to fix first (for example quote to cash, or purchase to stock) and how you will know it is fixed.",
      "Name one owner who can make decisions, and one person per department who will test.",
      "List every tool in use today: Tally, Excel sheets, WhatsApp groups, registers.",
      "Agree a go-live date and a date you will not move it past.",
    ],
  },
  {
    title: "2. Clean the master data",
    when: "Weeks 1 to 3",
    items: [
      "Items: one code per item, unit of sale, HSN, GST rate, reorder level. Merge duplicates.",
      "Customers and suppliers: legal name, GSTIN, state, credit limit, payment terms.",
      "Locations: every godown, store or plant, and who is responsible for each.",
      "For manufacturers: approved formulas or BOMs, routings, packing materials.",
      "Opening balances: decide the cut-over date and who signs off the numbers.",
    ],
  },
  {
    title: "3. Set up the system",
    when: "Weeks 2 to 4",
    items: [
      "Users and roles: who can create, approve and see what (sales should not see payroll).",
      "Numbering series for quotes, orders, challans, invoices and purchase orders.",
      "GST settings, e-invoice and e-way bill set-up where a GSP is configured.",
      "Approval rules: discounts, credit holds, purchase limits.",
      "Print formats and document templates your customers will see.",
    ],
  },
  {
    title: "4. Rehearse with a real day",
    when: "Week 4 or 5",
    items: [
      "Run one real day of orders, dispatches and invoices in parallel with the old way.",
      "Compare stock and receivables at the end of the day; explain every difference.",
      "Fix masters and settings, then rehearse again if the differences were large.",
      "Train each person on the two or three screens they will use daily, not the whole system.",
    ],
  },
  {
    title: "5. Go live",
    when: "Cut-over day",
    items: [
      "Physical stock count at every location; enter it as opening stock.",
      "Enter opening receivables and payables party by party.",
      "Freeze new entries in the old system from the cut-over date.",
      "Keep the old data read-only for reference.",
    ],
  },
  {
    title: "6. The first 30 days",
    when: "After go-live",
    items: [
      "A 15-minute daily review: what got stuck, what was entered late, what was entered outside the system.",
      "A weekly check of stock and receivables against reality.",
      "Close the first month in the new system before adding the next loop.",
      "Write down the next loop to bring in, and start its checklist at step 1.",
    ],
  },
];

export default function ErpImplementationChecklist() {
  return (
    <article className="blog-prose">
      <p className="blog-lead">
        <strong>
          Most ERP projects in small businesses don&apos;t fail because of the software. They fail because the data
          wasn&apos;t clean, nobody owned decisions, and go-live happened without a rehearsal.
        </strong>{" "}
        This checklist covers the six phases that matter, in order: decide what you are fixing, clean the master data,
        set up the system, rehearse with a real day, go live, and run the first 30 days. It works for any ERP.{" "}
        <a href="/downloads/zoveto-erp-implementation-checklist.pdf">Download the printable checklist (PDF, free, no
        sign-up)</a>.
      </p>

      <hr className="blog-rule" />

      {PHASES.map((phase) => (
        <section key={phase.title}>
          <h2>{phase.title}</h2>
          <p>
            <em>{phase.when}</em>
          </p>
          <ul>
            {phase.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      ))}

      <h2>The three mistakes to avoid</h2>
      <ul>
        <li>
          <strong>Moving everything at once.</strong> Start with one loop. Add the next once the first month closes
          cleanly.
        </li>
        <li>
          <strong>Importing dirty data.</strong> Duplicate items and parties in the old system become duplicate items
          and parties in the new one.
        </li>
        <li>
          <strong>Running two systems for months.</strong> A short parallel run is a rehearsal; a long one means nobody
          trusts either system.
        </li>
      </ul>
      <p>
        For a week-by-week view of the same journey, read the{" "}
        <Link href="/blog/erp-implementation-90-day-plan">90-day ERP implementation plan</Link>.
      </p>

      <hr className="blog-rule" />

      <h2>How Zoveto approaches implementation</h2>
      <p>
        Zoveto implementation is founder-led. It starts with a demo that maps your current tools, locations, team roles
        and the first loop worth fixing. The team then sets up the core modules, roles and masters needed for a useful
        pilot, gives you templates and review support for items, customers, stock and ledgers, and trains each team on
        its daily views. The <Link href="/system">order-to-cash walkthrough</Link> shows what each team does on the same
        order. Zoveto runs as a standalone Company Operating System, including the books. A one-way XML export can open
        those books for a CA. If you are coming from spreadsheets or Tally, see{" "}
        <Link href="/migrate-from-excel">moving from Excel</Link> and{" "}
        <Link href="/migrate-from-tally">moving from Tally</Link>. Before go-live, a physical count against the books
        is easier with the free <Link href="/templates">stock reconciliation template</Link>.
      </p>
      <p>
        Read the full <Link href="/implementation">implementation approach</Link>, or{" "}
        <Link href="/contact?intent=demo#demo">book a demo on your own data</Link>.
      </p>

      <h2>Frequently asked questions</h2>
      <div className="blog-faq">
        <details className="blog-faq__item">
          <summary className="blog-faq__question">What should an ERP implementation checklist include?</summary>
          <p className="blog-faq__answer">
            The scope and owner, master data clean-up, system set-up (roles, numbering, tax, approvals), a rehearsal with
            real transactions, the cut-over steps, and a review routine for the first 30 days.
          </p>
        </details>
        <details className="blog-faq__item">
          <summary className="blog-faq__question">What is the cut-over date in ERP implementation?</summary>
          <p className="blog-faq__answer">
            The date from which all new transactions are entered only in the new system. Opening stock and balances are
            taken as of that date.
          </p>
        </details>
        <details className="blog-faq__item">
          <summary className="blog-faq__question">Should we run the old and new system in parallel?</summary>
          <p className="blog-faq__answer">
            For a day or a few days, as a rehearsal, yes. For weeks or months, no: it doubles the work and nobody trusts
            either set of numbers.
          </p>
        </details>
      </div>
    </article>
  );
}
