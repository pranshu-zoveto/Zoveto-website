// /app/blog/_posts/fmcg-distribution-software-schemes-beats-claims.tsx

import React from "react";
import Link from "next/link";

const CHECKS = [
  ["Beats", "Beat plans per salesperson, a daily outlet list, visits logged with the order or the reason for no order"],
  ["Orders", "Orders from the field reach the depot the same day, checked against free stock and the outlet's credit"],
  ["Schemes", "The scheme rate or discount is applied when the order is taken, not corrected later on the invoice"],
  ["Van sales", "Van stock loaded, sold, returned and collected, closed at the end of each day"],
  ["Claims", "Every scheme sale traceable to an invoice line, so the claim to the company matches what was actually sold"],
  ["Collections", "Dues by outlet and by beat, visible to the salesperson before the next visit"],
] as const;

export default function FmcgDistributionSoftwareSchemesBeatsClaims() {
  return (
    <article className="blog-prose">
      <p className="blog-lead">
        <strong>
          FMCG distribution runs on three things that usually live in different places: beats in the salesperson&apos;s
          head, schemes in a WhatsApp forward, and claims in an Excel sheet made at month end.
        </strong>{" "}
        Good distribution software puts them on one record: the beat produces the order, the order carries the right
        scheme rate, and the invoice line becomes the evidence for the claim. When those three are connected, claims
        stop being a monthly reconstruction.
      </p>

      <hr className="blog-rule" />

      <h2>Where distributors lose money</h2>
      <ul>
        <li>
          <strong>Schemes applied wrongly:</strong> a scheme ended on the 15th but the old rate went out on the 20th, or a
          new scheme was never applied, and the outlet complains.
        </li>
        <li>
          <strong>Claims that don&apos;t match:</strong> the company asks for proof of scheme sales and the distributor
          can&apos;t tie the claim to invoices, so part of it is rejected or delayed.
        </li>
        <li>
          <strong>Beats nobody checks:</strong> outlets on the beat are skipped, and nobody knows until sales drop.
        </li>
        <li>
          <strong>Van stock that doesn&apos;t close:</strong> what was loaded, sold and returned doesn&apos;t add up at the
          end of the day.
        </li>
        <li>
          <strong>Credit that ships anyway:</strong> the order goes out to an outlet already past its limit.
        </li>
      </ul>

      <h2>What to check in FMCG distribution software</h2>
      <div className="blog-table-wrapper">
        <table className="blog-table">
          <thead>
            <tr>
              <th>Area</th>
              <th>What good looks like</th>
            </tr>
          </thead>
          <tbody>
            {CHECKS.map(([area, good]) => (
              <tr key={area}>
                <td>{area}</td>
                <td>{good}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>Making scheme claims painless</h2>
      <ol>
        <li>Enter each scheme once, with its start date, end date, products and outlets it applies to.</li>
        <li>Let the system apply the scheme at order time, so the salesperson can&apos;t forget it.</li>
        <li>Keep the scheme reference on the invoice line.</li>
        <li>At month end, filter invoice lines by scheme: that list is your claim, with the evidence attached.</li>
        <li>Reconcile what the company paid against the list, and follow up on the difference the same week.</li>
      </ol>

      <h2>A simple daily routine for the depot</h2>
      <ul>
        <li>Morning: each salesperson sees the day&apos;s beat, outlet dues and any active schemes.</li>
        <li>During the day: orders arrive at the depot as they are taken, not in a batch at night.</li>
        <li>Evening: van day close, collections deposited, and the next day&apos;s picks prepared.</li>
      </ul>

      <hr className="blog-rule" />

      <h2>How Zoveto handles FMCG distribution</h2>
      <p>
        Zoveto gives distribution teams beat plans, a daily &quot;My Day&quot; list, field visits and van day close.
        Pricing rules apply the right rate and discount when the quote or order is made, and each order is checked
        against free stock at the right depot or van location and against the outlet&apos;s credit before it is saved.
        Dispatch, GST invoices and collections sit on the same record, so every invoice line shows what was sold at what
        rate. That is the record your claim reconciliation needs. E-invoices and e-way bills are prepared where a GSP is
        configured. Owners see stuck orders, overdue outlets and stock at risk each morning in the{" "}
        <Link href="/command-center">owner Command Center</Link>, on the web or on WhatsApp.
      </p>
      <p>
        See the <Link href="/industries/distribution">distribution workflow</Link>, the{" "}
        <Link href="/erp-software-distributors-india">ERP for distributors</Link> page, or read{" "}
        <Link href="/blog/fmcg-erp-software-2027">what FMCG ERP should include</Link>. If outlet outstanding or van
        dispatch still lives in a sheet, the free{" "}
        <Link href="/templates">dealer credit and dispatch templates</Link> are a simple daily check.
      </p>

      <h2>Frequently asked questions</h2>
      <div className="blog-faq">
        <details className="blog-faq__item">
          <summary className="blog-faq__question">What is a beat in FMCG distribution?</summary>
          <p className="blog-faq__answer">
            A fixed route of outlets that a salesperson visits on a set day of the week to take orders and collect
            payments.
          </p>
        </details>
        <details className="blog-faq__item">
          <summary className="blog-faq__question">What is a scheme claim?</summary>
          <p className="blog-faq__answer">
            When a brand runs a scheme, such as a discount or free goods, the distributor gives it to outlets and then
            claims the cost back from the brand, with proof of the qualifying sales.
          </p>
        </details>
        <details className="blog-faq__item">
          <summary className="blog-faq__question">Do I need a separate DMS for FMCG distribution?</summary>
          <p className="blog-faq__answer">
            Not if your ERP covers beats, orders, stock by depot, schemes on invoice lines and collections. A separate
            DMS makes sense when the brand requires its own system.
          </p>
        </details>
      </div>
    </article>
  );
}
