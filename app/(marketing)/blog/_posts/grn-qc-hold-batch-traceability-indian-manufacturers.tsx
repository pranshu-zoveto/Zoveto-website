// /app/blog/_posts/grn-qc-hold-batch-traceability-indian-manufacturers.tsx

import React from "react";
import Link from "next/link";

const GRN_FIELDS = [
  ["Purchase order reference", "Which order this receipt belongs to"],
  ["Supplier and challan or invoice number", "Who sent the goods, and on which document"],
  ["Item, quantity ordered, quantity received", "Short, excess and correct receipts stay visible"],
  ["Batch or lot number, and expiry if used", "Traceability starts at receipt, not at packing"],
  ["Location and bin after put away", "Where the lot can be found later"],
  ["QC status", "Hold, cleared, or rejected"],
  ["Receiver and date", "Who accepted the goods into the plant"],
] as const;

const TRACE = [
  [
    "Backward",
    "From a finished batch to the raw material lots, GRNs and suppliers behind it",
  ],
  [
    "Forward",
    "From a raw material lot to every production batch and customer dispatch that used it",
  ],
  [
    "Hold",
    "A lot on QC hold cannot be issued to production or promised as finished goods",
  ],
] as const;

export default function GrnQcHoldBatchTraceabilityIndianManufacturers() {
  return (
    <article className="blog-prose">
      <p className="blog-lead">
        <strong>
          GRN, QC hold and batch traceability are one chain. Goods receipt records what arrived. QC hold stops
          untested material from being used. Batch or lot numbers let you follow that material into production
          and out to the customer.
        </strong>{" "}
        Indian MSME manufacturers often receive goods against a delivery challan, write a GRN later, keep QC
        results in a folder, and issue material to the line from a store register. When a customer complaint or
        a failed test arrives, nobody can say which supplier lot went into which finished batch.
      </p>
      <p>
        This guide covers the GRN to QC hold workflow, batch and lot traceability in Indian manufacturing, and
        the path from raw material to finished goods. Plant workflows are on{" "}
        <Link href="/industries/manufacturing">Zoveto for manufacturers</Link>. Production planning and material
        control sit on <Link href="/ppic-software">PPIC software</Link>.
      </p>

      <hr className="blog-rule" />

      <h2>Why GRN is the start of traceability</h2>
      <p>
        A goods receipt note is not only a purchase document. It is the moment a supplier lot becomes your
        stock. If receipt is informal, every later batch record is guessing.
      </p>
      <p>A usable GRN for a manufacturer records:</p>
      <div className="blog-table-wrapper">
        <table className="blog-table">
          <thead>
            <tr>
              <th>Field</th>
              <th>Why it matters</th>
            </tr>
          </thead>
          <tbody>
            {GRN_FIELDS.map(([field, why]) => (
              <tr key={field}>
                <td>{field}</td>
                <td>{why}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        Match the GRN to the purchase order and, when the bill arrives, to the supplier invoice. That 3-way
        match is how purchase, stores and accounts agree on what was ordered, what arrived and what you will
        pay. A GRN typed from the bill rather than from the dock will hide shorts and damage.
      </p>

      <h2>The GRN to QC hold workflow</h2>
      <p>On a plant that inspects incoming material, the sequence is:</p>
      <ol>
        <li>
          <strong>Goods arrive</strong> against a purchase order. Stores checks documents, quantity and visible
          damage at the dock.
        </li>
        <li>
          <strong>GRN is posted</strong> for the quantity actually received, with batch or lot and expiry where
          the material carries them.
        </li>
        <li>
          <strong>The lot goes on QC hold</strong> if it must be tested or inspected before use. Hold stock is
          physically identified and system-blocked.
        </li>
        <li>
          <strong>QC records the result</strong> against that GRN and lot: cleared, rejected, or accepted with a
          documented concession.
        </li>
        <li>
          <strong>Cleared stock is put away</strong> to a store location. Rejected stock stays blocked for
          return, replacement or disposal.
        </li>
        <li>
          <strong>Only cleared stock can be issued</strong> to production. Planning should not treat hold
          quantity as available material.
        </li>
      </ol>
      <p>
        The failure mode is issuing material while QC is still pending, because the line is waiting. That saves
        an hour and loses the trail. If a lot later fails, you cannot say whether it entered a batch. Hold has
        to mean the material cannot move.
      </p>

      <h2>What QC hold must block</h2>
      <ul>
        <li>Issue to production.</li>
        <li>Transfer to another store as if it were free stock.</li>
        <li>Promise to a customer as finished goods, if the hold is on a finished lot.</li>
        <li>Silent quantity edits that hide a rejection.</li>
      </ul>
      <p>
        Hold quantity should appear separately from free stock. Purchase and planning need to see that material
        is on site and still unusable. A single on-hand number that includes hold stock will cause a planner to
        promise a date the line cannot meet.
      </p>

      <h2>Batch and lot traceability from raw material to finished goods</h2>
      <p>
        Traceability is the ability to walk the chain in both directions, and to stop a lot while you
        investigate.
      </p>
      <div className="blog-table-wrapper">
        <table className="blog-table">
          <thead>
            <tr>
              <th>Direction</th>
              <th>Question it answers</th>
            </tr>
          </thead>
          <tbody>
            {TRACE.map(([direction, question]) => (
              <tr key={direction}>
                <td>{direction}</td>
                <td>{question}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        For that walk to work, each production batch needs a batch number, the formula or BOM version used, the
        raw material lots issued, quantities issued, QC results, and the finished quantity packed. Dispatch then
        records which customers received which finished batch.
      </p>
      <p>
        Lot numbers can come from the supplier or be assigned at GRN. What matters is that the same identifier
        is used at receipt, QC, issue, production and dispatch. A store register that says &quot;chemical
        drum&quot; without a lot cannot support a recall or a customer audit.
      </p>

      <h2>Issuing material to production</h2>
      <p>
        Material issue is the bridge between stores and the batch. A clean issue records:
      </p>
      <ul>
        <li>Production order or batch number.</li>
        <li>Item, lot and quantity issued.</li>
        <li>Store location the lot left.</li>
        <li>Person who issued and person who received on the line.</li>
        <li>Any return of unused material, back to the same lot where possible.</li>
      </ul>
      <p>
        FIFO or FEFO picking matters when lots expire or when older receipts should move first. The rule only
        works if lots are identified at GRN and remain identified in the store. Planning that checks free stock
        without checking hold and expiry will still release a batch the store cannot legally or safely issue.
      </p>
      <p>
        PPIC uses that same material picture. Before a date is promised, raw and packing material should be
        checked against live stock, including what is on hold and what is already reserved for other orders.
        Shortages raise a purchase request instead of a hopeful start.
      </p>

      <h2>Finished goods, dispatch and the customer trail</h2>
      <p>
        When production completes, the finished batch should carry its batch number, quantity, QC release, and
        manufacturing and expiry dates where they apply. Put away to the finished goods store keeps that
        identity. Dispatch then picks the released batch, not a generic SKU quantity.
      </p>
      <p>
        The customer trail is: finished batch, dispatch, GST invoice, customer. If a complaint arrives, you
        start from the invoice or the batch code on the pack, find the production batch, find the raw material
        lots, and find the GRNs. If any hop is missing, the investigation becomes a warehouse search.
      </p>

      <h2>A weekly traceability check for a small plant</h2>
      <ol>
        <li>List GRNs from the week that are still on QC hold, with age in days.</li>
        <li>Confirm no hold lot was issued to production.</li>
        <li>Pick one finished batch and walk backward to raw material lots and GRNs.</li>
        <li>Pick one raw material lot and walk forward to batches and dispatches.</li>
        <li>Check that rejected lots are still blocked and have a disposition.</li>
        <li>Check that opening stock of lots matches receipts, issues, returns and dispatches.</li>
      </ol>
      <p>
        If the backward or forward walk cannot be completed from records, fix the missing hop before you add
        more SKUs or more shifts. Traceability fails at the first unrecorded movement.
      </p>

      <h2>How Zoveto keeps GRN, hold and batches on one record</h2>
      <p>
        <Link href="/">Zoveto</Link> is a standalone Company Operating System for Indian manufacturers,
        distributors and traders. For manufacturers, purchase, GRN, inventory, production, dispatch, GST
        invoicing and the books post to one record. Warehouse receiving can place stock on QC hold until it is
        cleared. Lot tracking with FIFO or FEFO is available where batches or expiry matter. PPIC follows each
        manufacturing order through planning, purchase, material testing, production and dispatch.
      </p>
      <p>
        See <Link href="/industries/manufacturing">manufacturing workflows</Link>,{" "}
        <Link href="/ppic-software">PPIC software for production planning</Link> and{" "}
        <Link href="/company-operating-system-india">the company operating system for Indian SMEs</Link>.
        Cosmetics and FMCG plants that also need formula versions and batch documents can read the cosmetics
        manufacturing pages; the GRN and hold discipline in this guide still applies.
      </p>

      <h2>What to ask in a manufacturing software demo</h2>
      <ul>
        <li>Can a GRN record supplier lot, received quantity and QC status?</li>
        <li>Does QC hold block issue to production?</li>
        <li>Can planning see free stock separately from hold stock?</li>
        <li>Does material issue capture the lot consumed by the batch?</li>
        <li>Can you walk from a finished batch back to GRNs, and from a GRN forward to customers?</li>
        <li>Does dispatch pick released finished batches rather than a generic quantity?</li>
      </ul>
      <p>
        Bring one raw material you currently inspect, and one finished batch from last month. Ask the vendor to
        show the trail using those examples.
      </p>

      <h2>Who this is for</h2>
      <ul>
        <li>Indian MSME manufacturers who receive raw material against purchase orders</li>
        <li>Plants that inspect or test incoming lots before issue</li>
        <li>Teams that need batch or lot traceability from GRN to customer dispatch</li>
        <li>Owners who currently keep GRN, QC and batch records in separate files</li>
      </ul>
      <p>
        A trader who does not convert material may still need GRN and lot control for dated goods. This guide
        is written for plants that issue material into production and need the finished batch to remember where
        it came from.
      </p>

      <hr className="blog-rule" />

      <h2>How to start</h2>
      <p>
        Pick one raw material lot received this month and try to walk it forward to a finished batch and a
        customer. Then <Link href="/contact#demo">book a founder-led walkthrough</Link> of about 20 minutes and
        bring that lot, your GRN practice and one recent QC hold. Qualified teams get a 14-day free trial on
        the plan they choose.
      </p>
      <p>
        Related: <Link href="/industries/manufacturing">Zoveto for manufacturers</Link>,{" "}
        <Link href="/ppic-software">PPIC software</Link>,{" "}
        <Link href="/company-operating-system-india">company operating system for Indian SMEs</Link>,{" "}
        <Link href="/warehouse-management-system-india">warehouse management system for India</Link> and{" "}
        <Link href="/blog/production-planning-and-control-guide">production planning and control guide</Link>.
      </p>

      <h2>Frequently asked questions</h2>
      <div className="blog-faq">
        <details className="blog-faq__item">
          <summary className="blog-faq__question">What is a GRN in manufacturing?</summary>
          <p className="blog-faq__answer">
            A goods receipt note records what actually arrived against a purchase order: item, quantity, batch
            or lot, date and receiver. It is the start of both inventory and traceability.
          </p>
        </details>
        <details className="blog-faq__item">
          <summary className="blog-faq__question">What does QC hold mean?</summary>
          <p className="blog-faq__answer">
            QC hold means the received lot is on site but cannot be issued to production, transferred as free
            stock, or treated as available until QC clears it or records a documented concession.
          </p>
        </details>
        <details className="blog-faq__item">
          <summary className="blog-faq__question">What is batch or lot traceability?</summary>
          <p className="blog-faq__answer">
            It is the ability to go backward from a finished batch to the raw material lots and GRNs behind it,
            and forward from a raw material lot to every batch and customer dispatch that used it.
          </p>
        </details>
        <details className="blog-faq__item">
          <summary className="blog-faq__question">When should lot numbers be assigned?</summary>
          <p className="blog-faq__answer">
            At GRN, using the supplier lot where one exists, or an internal lot if it does not. The same
            identifier should be used at QC, material issue, production and dispatch.
          </p>
        </details>
        <details className="blog-faq__item">
          <summary className="blog-faq__question">How do we try this on our own plant records?</summary>
          <p className="blog-faq__answer">
            Book a founder-led walkthrough of about 20 minutes and bring one inspected raw material and one
            finished batch. Qualified teams get a 14-day free trial on the plan they choose.
          </p>
        </details>
      </div>
    </article>
  );
}
