// /app/blog/_posts/how-to-choose-erp-software-checklist.tsx

import React from "react";
import Link from "next/link";

const SCORECARD = [
  ["Your 5 core workflows run end to end in the demo", "High", "Your own order, your own item, start to finish"],
  ["Stock is reserved when the order is confirmed", "High", "Two people cannot promise the same units"],
  ["Invoice comes from what was dispatched", "High", "No retyping by accounts"],
  ["Industry fit: batches and expiry, or BOM and production stages", "High", "Shown on screen, not on a slide"],
  ["Accounts and CA plan agreed", "Medium", "What moves to the new books, what stays as archive, who signs off"],
  ["Roles, approvals and audit trail", "Medium", "Each user sees only their work; changes are logged"],
  ["Data migration scope and owner", "Medium", "Masters, opening stock and balances, named owner"],
  ["Data export and exit terms", "Medium", "You can take your data out in a usable format"],
  ["Support hours and implementation plan", "Medium", "Named contact, dated go-live, written plan"],
] as const;

export default function HowToChooseErpSoftwareChecklist() {
  return (
    <article className="blog-prose">
      <p className="blog-lead">
        <strong>
          Most ERP decisions in small Indian businesses are made after two or three demos that each showed the vendor&apos;s
          best screens.
        </strong>{" "}
        Nobody asked to see their own order go through. Six months later the team is back on WhatsApp and Excel, with an
        expensive system sitting beside them. This checklist is the opposite: 12 points, in the order you should check
        them, built around your own workflows.
      </p>
      <p>
        It is written for traders, distributors and manufacturers choosing their first real ERP, or replacing one that did
        not stick. If you have already chosen, the{" "}
        <Link href="/blog/erp-implementation-checklist">ERP implementation checklist</Link> covers what comes next.
      </p>

      <hr className="blog-rule" />

      <h2>Before you look at any software</h2>
      <ol>
        <li>
          <strong>Write down your 5 core workflows.</strong> For a distributor that is usually dealer order to dispatch,
          purchase to payment, stock transfer between godowns, returns, and collections. For a manufacturer, add planning
          to production and dispatch. One page each: who does what, on which document, and where it goes wrong today.
        </li>
        <li>
          <strong>Decide the cutover scope.</strong> If orders, stock and dispatch have outgrown the books, plan to
          move operations and the books together. Past years can stay in Tally as a read-only archive. Decide this
          before the demos, so you judge each system against the right job.
        </li>
        <li>
          <strong>Name an owner for the data.</strong> Item masters, parties, units, tax rates, opening stock and opening
          balances have to be cleaned by someone inside the business. If nobody owns it, no software will fix it.
        </li>
        <li>
          <strong>Budget for time, not only licences.</strong> Count the hours your team will spend on setup, training and
          a parallel run. A cheaper system that needs twice the setup time is not cheaper.
        </li>
      </ol>

      <h2>During the demos</h2>
      <ol start={5}>
        <li>
          <strong>Run a scripted demo with your own data.</strong> Send every vendor the same script: one real order, one
          real item, one real shortage. Ask them to run it end to end while you watch. Anything they cannot show, mark as
          missing.
        </li>
        <li>
          <strong>Check where stock truth comes from.</strong> Ask what happens when two salespeople confirm the same units.
          A good answer is that the order reserves stock at the right location. Ask how stock looks across godowns or
          branches.
        </li>
        <li>
          <strong>Check how the invoice is made.</strong> The invoice should be generated from what was dispatched, not
          typed again by accounts. Ask how short picks and substitutions flow into the invoice, and how e-invoices and e-way
          bills are produced. Also ask whether the system prepares GST returns for your CA or claims to file them.
        </li>
        <li>
          <strong>Test the part only your industry has.</strong> For FMCG and cosmetics, batch numbers, expiry dates and
          FEFO picking. For manufacturers, the bill of materials, raw and packing material checks, and production stages.
          Ask to see it on screen.
        </li>
        <li>
          <strong>Check roles and the audit trail.</strong> Can the godown see only godown work? Who can edit a confirmed
          invoice, and is that change logged with a name and time?
        </li>
        <li>
          <strong>Watch someone on the floor use it.</strong> If your godown team works on phones, ask to see the phone
          screens. A system the floor will not open will not hold correct stock.
        </li>
      </ol>

      <h2>Before you sign</h2>
      <ol start={11}>
        <li>
          <strong>Get the implementation plan in writing.</strong> Named contact, support hours, which workflow goes live
          first, a parallel run period and a go-live date.
        </li>
        <li>
          <strong>Check your exit.</strong> Ask how you export your data if you leave, in what format, and what the
          contract says about notice and data retention. A vendor confident in the product will answer this plainly.
        </li>
      </ol>

      <h2>A simple scorecard</h2>
      <p>
        Score each vendor 0, 1 or 2 on every line after the scripted demo. A 0 on any high-weight line usually rules the
        vendor out, whatever the total.
      </p>
      <div className="blog-table-wrapper">
        <table className="blog-table">
          <thead>
            <tr>
              <th>What to check</th>
              <th>Weight</th>
              <th>What good looks like</th>
            </tr>
          </thead>
          <tbody>
            {SCORECARD.map(([what, weight, good]) => (
              <tr key={what}>
                <td>{what}</td>
                <td>{weight}</td>
                <td>{good}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>Red flags</h2>
      <ul>
        <li>The demo only uses the vendor&apos;s sample company, never your item or your order.</li>
        <li>&quot;We can customise that&quot; is the answer to a core workflow, with no date or cost attached.</li>
        <li>Stock is shown as one number, with no answer for what is reserved or where it sits.</li>
        <li>Nobody can say who owns your data migration or when go-live is.</li>
        <li>Questions about exporting your data get a vague answer.</li>
      </ul>

      <h2>Where Zoveto fits</h2>
      <p>
        Zoveto is a Company Operating System for Indian manufacturers, distributors and traders. A sales order reserves
        stock at the right location, the warehouse picks against it, and the GST invoice is generated from what shipped.
        For FMCG and cosmetics it tracks batches with FIFO or FEFO; for manufacturers,{" "}
        <Link href="/ppic-software">PPIC</Link> checks raw and packing material against live stock before a date is
        promised. Zoveto is a standalone Company Operating System, including the books. A one-way XML export can open
        those books for a CA who still works in Tally. Zoveto is not a like-for-like replacement of Tally for
        voucher-only accounting.
      </p>
      <p>
        Bring your own order to a <Link href="/contact#demo">founder-led walkthrough</Link> and score us with the same
        checklist. Related reading: <Link href="/blog/erp-for-msme-distributors-india">ERP for MSME distributors in
        India</Link>, <Link href="/blog/order-to-cash-software-for-msme-distributors">order to cash software</Link>,{" "}
        <Link href="/blog/inventory-software-small-business-buyers-guide">inventory software buyer&apos;s guide</Link>{" "}
        and <Link href="/migrate-from-tally">how to migrate from Tally</Link>.
      </p>

      <h2>Frequently asked questions</h2>
      <div className="blog-faq">
        <details className="blog-faq__item">
          <summary className="blog-faq__question">How do I choose ERP software for a small business in India?</summary>
          <p className="blog-faq__answer">
            Write down your 5 core workflows first, then send every vendor the same demo script using your own order and
            item. Score each vendor on stock reservation, invoicing from dispatch, your industry&apos;s needs, roles and
            audit trail, data migration, support and data export.
          </p>
        </details>
        <details className="blog-faq__item">
          <summary className="blog-faq__question">How many ERP vendors should we compare?</summary>
          <p className="blog-faq__answer">
            Three is usually enough. More than that and the demos blur together. Shortlist on your workflows, then run the
            same scripted demo with each.
          </p>
        </details>
        <details className="blog-faq__item">
          <summary className="blog-faq__question">Should we replace Tally when we buy an ERP?</summary>
          <p className="blog-faq__answer">
            If the business has outgrown voucher-only accounting, plan to move operations and the books onto one
            system. Past years can stay in Tally as a read-only archive. Decide this before the demos so you judge each
            system against the right job.
          </p>
        </details>
        <details className="blog-faq__item">
          <summary className="blog-faq__question">What is a scripted ERP demo?</summary>
          <p className="blog-faq__answer">
            A demo where you send the vendor one real order, one real item and one real problem from your business, and
            ask them to run it end to end while you watch. It shows what the system does for you rather than its best
            screens.
          </p>
        </details>
        <details className="blog-faq__item">
          <summary className="blog-faq__question">What are the red flags when choosing an ERP?</summary>
          <p className="blog-faq__answer">
            Demos that never use your data, core workflows answered with customisation and no date, stock shown as a
            single number, no named owner for data migration, and vague answers about exporting your data.
          </p>
        </details>
      </div>
    </article>
  );
}
