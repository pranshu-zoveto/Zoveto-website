// /app/blog/_posts/fmcg-erp-software-2027.tsx

import React from "react";
import Link from "next/link";

const MANUFACTURERS = [
  ["Formulas and BOMs", "Raw material and packaging BOM per SKU, with versions"],
  ["Production planning", "Material checked against stock before a date is promised"],
  ["Batches", "Pilot and bulk batches, each with its own material issue and QC"],
  ["QC", "Inputs tested before use; finished goods released with batch details"],
  ["Finished goods", "Batch number, manufacture and expiry dates, MRP on every unit"],
  ["Costing", "Batch cost from actual consumption, not an estimate"],
] as const;

const DISTRIBUTORS = [
  ["Multi-depot stock", "Stock per depot and in transit, one figure for everyone"],
  ["FEFO", "First-expiry-first-out picking, near-expiry reports"],
  ["Credit control", "Limits and holds at order confirmation, not after dispatch"],
  ["Dispatch to invoice", "GST invoice created from what actually shipped"],
  ["Returns", "Returns reopen stock with a reason, and credit notes follow"],
  ["Reports", "Depot and route views from posted sales, not a rebuilt MIS"],
] as const;

function NeedTable({ rows }: { rows: readonly (readonly [string, string])[] }) {
  return (
    <div className="blog-table-wrapper">
      <table className="blog-table">
        <thead>
          <tr>
            <th>Need</th>
            <th>What to check</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([need, check]) => (
            <tr key={need}>
              <td>{need}</td>
              <td>{check}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function FmcgErpSoftware2027() {
  return (
    <article className="blog-prose">
      <p className="blog-lead">
        <strong>
          FMCG businesses sell many low-value units fast, with short shelf lives and thin margins.
        </strong>{" "}
        An FMCG ERP has to keep batch and expiry visible from the plant to the depot, stop sales from promising stock
        another branch already committed, hold credit at the order, and turn every dispatch into an invoice the same
        day. Manufacturers also need production planning tied to raw and packing material.
      </p>

      <hr className="blog-rule" />

      <h2>What makes FMCG different</h2>
      <ul>
        <li>
          <strong>Volume:</strong> hundreds of orders a day across distributors, retailers and modern trade.
        </li>
        <li>
          <strong>Shelf life:</strong> expiry turns slow stock into a write-off.
        </li>
        <li>
          <strong>Many locations:</strong> plants, depots, vans and in-transit stock.
        </li>
        <li>
          <strong>Schemes and discounts:</strong> they change often and quietly eat margin.
        </li>
        <li>
          <strong>Credit:</strong> dealers and distributors buy on credit, and collections decide cash flow.
        </li>
      </ul>
      <p>
        Generic accounting software handles none of these well on its own, which is why FMCG teams end up with side
        sheets.
      </p>

      <h2>For FMCG manufacturers</h2>
      <NeedTable rows={MANUFACTURERS} />

      <h2>For FMCG distributors</h2>
      <NeedTable rows={DISTRIBUTORS} />

      <h2>Questions to ask any FMCG ERP vendor</h2>
      <ol>
        <li>Show me one order from the distributor&apos;s enquiry to the GST invoice, without leaving the system.</li>
        <li>How does near-expiry stock show up, and who is alerted?</li>
        <li>What happens when a dealer is over their credit limit?</li>
        <li>For manufacturing: show me a shortage turning into a purchase request.</li>
        <li>What does it cost per year with all my users, depots and plants, including setup?</li>
      </ol>

      <h2>Signs you need an FMCG ERP now</h2>
      <ul>
        <li>You discover expired goods during counts.</li>
        <li>Two depots sell the same stock.</li>
        <li>Invoices are typed after dispatch, from memory or paper.</li>
        <li>Your plant cannot say when an order will be ready without calling the floor.</li>
      </ul>

      <hr className="blog-rule" />

      <h2>How Zoveto fits FMCG</h2>
      <p>
        For manufacturers, Zoveto keeps formulas, packaging BOMs, production, finished goods, dispatch and the GST
        invoice on one record. <Link href="/ppic-software">Zoveto PPIC</Link> tracks each order through nine stages
        from planning to dispatch, checks raw and packing material against live stock before a date is promised, and
        lets bulk production run as several batches, each with its own BOM. For distributors, Zoveto keeps depot and
        in-transit stock visible, picks by FEFO where shelf life matters, enforces credit limits and holds at order
        confirmation, and creates invoices from posted dispatch.
      </p>
      <p>
        See the <Link href="/industries/cosmetics-fmcg">cosmetics and FMCG page</Link>, the{" "}
        <Link href="/industries/distribution">distribution page</Link>, or the FMCG &amp; Cosmetics plan on{" "}
        <Link href="/pricing">pricing</Link>. If depot stock, dispatch or dealer credit still need a spreadsheet check,
        use the free <Link href="/templates">Excel templates</Link>.
      </p>

      <h2>Frequently asked questions</h2>
      <div className="blog-faq">
        <details className="blog-faq__item">
          <summary className="blog-faq__question">What is FMCG ERP software?</summary>
          <p className="blog-faq__answer">
            An ERP built around fast-moving goods: batches and expiry, multi-location stock, credit control,
            high-volume dispatch and, for manufacturers, production planning.
          </p>
        </details>
        <details className="blog-faq__item">
          <summary className="blog-faq__question">
            Do FMCG distributors need a separate distributor management system?
          </summary>
          <p className="blog-faq__answer">
            A DMS focuses on secondary sales and field teams. If you also need stock, purchase, dispatch and accounts on
            one record, an ERP covers more of the chain. Many businesses need both views from the same data.
          </p>
        </details>
        <details className="blog-faq__item">
          <summary className="blog-faq__question">Can one ERP handle both manufacturing and distribution?</summary>
          <p className="blog-faq__answer">
            Yes, if it covers production planning and multi-depot stock on the same record. Ask the vendor to show both
            flows in one demo.
          </p>
        </details>
      </div>
    </article>
  );
}
