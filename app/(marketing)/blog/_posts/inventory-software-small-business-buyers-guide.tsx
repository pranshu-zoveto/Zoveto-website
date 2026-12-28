// /app/blog/_posts/inventory-software-small-business-buyers-guide.tsx

import React from "react";
import Link from "next/link";

const CHECKLIST = [
  ["Multi-location stock", "Can I see stock per godown and in transit between them?", "Transfers are where stock goes missing"],
  ["Goods receipt (GRN)", "Is every receipt tied to a purchase order and approval?", "Stops orphan receipts and supplier disputes"],
  ["Batch and expiry", "Can it pick first-expiry-first-out (FEFO)?", "Cuts write-offs on dated goods"],
  ["Reorder rules", "Does it alert on reorder points and raise a purchase request?", "Stops both stock-outs and over-buying"],
  ["Barcode or QR", "Can staff scan on a phone, or do I need special hardware?", "Decides how fast counts and dispatch run"],
  ["Ageing and slow movers", "Is there a report finance trusts?", "Shows where cash is stuck"],
  ["Link to sales and billing", "Does dispatch create the invoice from the same record?", "No second version of what shipped"],
  ["GST documents (India)", "Are invoices and credit notes GST-ready?", "Avoids re-keying in an accounting tool"],
  ["Users and roles", "Can I limit who sees cost and who can adjust stock?", "Protects margin data and stops quiet edits"],
] as const;

export default function InventorySoftwareSmallBusinessBuyersGuide() {
  return (
    <article className="blog-prose">
      <p className="blog-lead">
        <strong>
          The right inventory software for a small business is the one your team will update every day and your
          accountant will trust at month end.
        </strong>{" "}
        Before comparing brands, decide how many locations you run, whether your goods have batches or expiry dates,
        and whether stock must flow straight into invoices and accounts. Those three answers rule out most of the
        market.
      </p>

      <hr className="blog-rule" />

      <h2>Signs you have outgrown spreadsheets</h2>
      <ul>
        <li>Two branches give different stock figures for the same item.</li>
        <li>You find dead stock only during the annual count.</li>
        <li>Sales promises delivery from stock that was already sold.</li>
        <li>Finance posts stock adjustments weeks after the goods moved.</li>
        <li>Expired goods are discovered in the godown, not on a report.</li>
      </ul>
      <p>If two or more sound familiar, the cost is already in your margin.</p>

      <h2>The checklist: what to evaluate</h2>
      <div className="blog-table-wrapper">
        <table className="blog-table">
          <thead>
            <tr>
              <th>Need</th>
              <th>Question to ask the vendor</th>
              <th>Why it matters</th>
            </tr>
          </thead>
          <tbody>
            {CHECKLIST.map(([need, question, why]) => (
              <tr key={need}>
                <td>{need}</td>
                <td>{question}</td>
                <td>{why}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p>
        Some trades have a stock question of their own. A{" "}
        <Link href="/industries/stone-marble-tiles">marble, granite or tile trader</Link>, for example, should ask how
        lots are recorded before comparing anything else.
      </p>

      <h2>Stand-alone app or part of an ERP?</h2>
      <p>
        A stand-alone inventory app is quick to start and fine when you have one location and simple goods. It becomes
        a problem when sales, purchase and accounts each keep their own figures and someone reconciles them every week.
        An inventory module inside an ERP takes longer to set up but keeps stock, orders and invoices on one record. A
        useful test: count how many times a week someone exports stock to a spreadsheet to answer a question. If
        it&apos;s more than a few, the app is too separate. If the harder problem is the physical work of receiving,
        picking and dispatch, read about{" "}
        <Link href="/warehouse-management-system-india">warehouse management systems</Link> as well.
      </p>

      <h2>Getting accuracy first</h2>
      <p>Software will not fix stock accuracy by itself. Three habits matter more than any feature:</p>
      <ol>
        <li>
          <strong>Disciplined GRN.</strong> Nothing enters the godown without a receipt in the system.
        </li>
        <li>
          <strong>Cycle counts.</strong> Count a few items every week instead of everything once a year, starting with
          your fastest movers.
        </li>
        <li>
          <strong>Reorder points from demand.</strong> Set them from what you actually sell, not gut feel. Our{" "}
          <Link href="/reorder-point-calculator">reorder point calculator</Link> shows the formula. If you still count
          stock against the books by hand, the free{" "}
          <Link href="/templates">books vs godown stock reconciliation sheet</Link> records the quantity and rupee
          difference.
        </li>
      </ol>

      <h2>Questions to ask before you sign</h2>
      <ul>
        <li>What does it cost per year with all the users and locations I need, including setup?</li>
        <li>Can I export all my data if I leave?</li>
        <li>Who trains my team, and on what?</li>
        <li>Can I start with one location and add the rest later?</li>
      </ul>

      <hr className="blog-rule" />

      <h2>How Zoveto handles inventory</h2>
      <p>
        Zoveto&apos;s inventory runs across warehouses with reorder alerts, barcode and QR labels, batch and expiry
        tracking with FEFO picking, and stock movements tied to one operating record. Reorder rules can raise purchase
        requests, GRNs tie to purchase orders, and GST invoices come from posted dispatch, so sales, the warehouse and
        finance read the same number. You can start with one location. See{" "}
        <Link href="/inventory-management-software-india">inventory management software</Link> or compare{" "}
        <Link href="/pricing">plans and pricing</Link>. If books and godown counts disagree across locations, read{" "}
        <Link href="/blog/multi-godown-inventory-reconciliation-india">multi-godown stock reconciliation</Link>.
      </p>

      <h2>Frequently asked questions</h2>
      <div className="blog-faq">
        <details className="blog-faq__item">
          <summary className="blog-faq__question">What is the best inventory software for a small business?</summary>
          <p className="blog-faq__answer">
            The one that fits your number of locations, your goods (batches, expiry, serial numbers) and how closely
            stock must connect to invoicing. Check the table above against your own operation.
          </p>
        </details>
        <details className="blog-faq__item">
          <summary className="blog-faq__question">Do I need barcodes?</summary>
          <p className="blog-faq__answer">
            Not on day one. They help most once you have more than a few hundred items or several people picking.
          </p>
        </details>
        <details className="blog-faq__item">
          <summary className="blog-faq__question">What if our stock currently lives next to Tally?</summary>
          <p className="blog-faq__answer">
            Many small businesses currently keep books in Tally and stock in a separate sheet. Ask whether the system
            you buy becomes the operating record for stock and invoices, or only another place to retype them. If you
            plan to move off Tally, read{" "}
            <Link href="/migrate-from-tally">how to migrate from Tally to an ERP</Link>.
          </p>
        </details>
      </div>
    </article>
  );
}
