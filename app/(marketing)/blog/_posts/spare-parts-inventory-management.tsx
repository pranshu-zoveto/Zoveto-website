// /app/blog/_posts/spare-parts-inventory-management.tsx

import React from "react";
import Link from "next/link";

const REORDER = [
  ["Fast movers", "Reorder point from average daily sales and supplier lead time"],
  ["Slow movers", "Order on demand, or hold one at the main branch only"],
  ["Seasonal parts", "Raise stock ahead of the season, review after"],
  ["Dead stock", "Review quarterly; return, transfer or clear"],
] as const;

export default function SparePartsInventoryManagement() {
  return (
    <article className="blog-prose">
      <p className="blog-lead">
        <strong>
          Spare parts inventory is hard because the catalogue is huge and the parts look alike.
        </strong>{" "}
        Accuracy comes from four habits: one clean part number per item, a recorded link from every old part number to
        its replacement, a bin location for every item, and a scan check before anything leaves the counter. Software
        helps only if it makes those four habits part of daily work.
      </p>

      <hr className="blog-rule" />

      <h2>Why parts inventory goes wrong</h2>
      <ul>
        <li>
          <strong>Look-alike codes:</strong> two part numbers differ by one character, and the wrong one ships.
        </li>
        <li>
          <strong>Supersessions:</strong> the manufacturer replaces part A with part B, but your system still shows A as
          out of stock while B sits on the shelf.
        </li>
        <li>
          <strong>Pack sizes:</strong> a box of ten is sold as one, or the other way round.
        </li>
        <li>
          <strong>Branch skew:</strong> one branch runs out while another holds slow stock.
        </li>
        <li>
          <strong>Memory:</strong> the one person who knows where everything is goes on leave.
        </li>
      </ul>

      <h2>1. Clean up part numbers</h2>
      <p>
        Pick one format for each brand&apos;s part numbers and stick to it: no spaces in some entries and dashes in
        others. Store the manufacturer&apos;s number, your internal code if you use one, the description, the vehicle
        or machine fitment, and the unit of sale. Merge duplicates before you add anything new.
      </p>

      <h2>2. Record supersessions</h2>
      <p>When a part is replaced, link the old number to the new one rather than deleting it. Then:</p>
      <ul>
        <li>A search for the old number shows the replacement and its stock.</li>
        <li>Old stock is sold first if the parts are interchangeable.</li>
        <li>Sales history carries over, so reorder rules stay right.</li>
      </ul>

      <h2>3. Give every item a bin</h2>
      <p>
        A bin location (rack, shelf, bin) for every item turns picking from a search into a walk. Put fast movers near
        the counter, label every bin, and record moves when stock is relocated.
      </p>

      <h2>4. Check before it leaves</h2>
      <p>
        Scanning the part at picking and again at packing catches most wrong-part errors before they become returns and
        credit notes. A phone camera is enough to start.
      </p>

      <h2>5. Reorder by movement, not habit</h2>
      <div className="blog-table-wrapper">
        <table className="blog-table">
          <thead>
            <tr>
              <th>Item type</th>
              <th>Reorder approach</th>
            </tr>
          </thead>
          <tbody>
            {REORDER.map(([type, approach]) => (
              <tr key={type}>
                <td>{type}</td>
                <td>{approach}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        To work out a reorder point for a fast mover, try the{" "}
        <Link href="/reorder-point-calculator">reorder point calculator</Link>. If branch counts already disagree with
        the books, the free <Link href="/templates">books vs godown stock reconciliation sheet</Link> records each
        difference before you adjust anything.
      </p>

      <h2>What to look for in spare parts software</h2>
      <ul>
        <li>Fast search by part number, description and fitment.</li>
        <li>Stock per branch, with transfers and in-transit visible.</li>
        <li>Reservation when a quote becomes an order, so the same part isn&apos;t sold twice.</li>
        <li>Scan-backed picking and packing.</li>
        <li>GST invoices from the dispatch record, with returns linked back to the original sale.</li>
        <li>Credit limits checked at order time.</li>
      </ul>

      <hr className="blog-rule" />

      <h2>How Zoveto handles parts trading</h2>
      <p>
        Zoveto keeps branch balances accurate through GRN, transfers, reservations and dispatch postings, and reserves
        stock when a quote becomes an order. Picking and packing are scan-backed, with mismatch checks before the carton
        leaves. Invoice lines come from the dispatch record the warehouse closed, credit limits are checked when the
        order is saved, and returns link back to the original dispatch. Enquiries and quotes keep the customer&apos;s
        part history, so the next quote starts from facts. If branch counts already disagree with the system, start
        with the <Link href="/operational-proof/inventory-chaos">stock mismatch guide</Link> before you adjust anything.
      </p>
      <p>
        See <Link href="/industries/spare-parts-trading">spare parts trading</Link>, the{" "}
        <Link href="/warehouse-management-system-india">warehouse workflow</Link>, or{" "}
        <Link href="/blog/erp-for-msme-distributors-india">ERP for MSME distributors in India</Link>.
      </p>

      <h2>Frequently asked questions</h2>
      <div className="blog-faq">
        <details className="blog-faq__item">
          <summary className="blog-faq__question">What is a part supersession?</summary>
          <p className="blog-faq__answer">
            When a manufacturer replaces one part number with another, the old number is superseded. Recording the link
            lets you find and sell the replacement.
          </p>
        </details>
        <details className="blog-faq__item">
          <summary className="blog-faq__question">How many bins do I need?</summary>
          <p className="blog-faq__answer">
            One per item at minimum. Fast movers may need a pick bin and a reserve bin.
          </p>
        </details>
        <details className="blog-faq__item">
          <summary className="blog-faq__question">Do I need barcodes on every part?</summary>
          <p className="blog-faq__answer">
            Most branded parts already carry a barcode or part number label. Print your own only for parts without one.
          </p>
        </details>
      </div>
    </article>
  );
}
