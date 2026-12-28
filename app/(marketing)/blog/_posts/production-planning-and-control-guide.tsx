// /app/blog/_posts/production-planning-and-control-guide.tsx

import React from "react";
import Link from "next/link";

const FAILURES = [
  ["A date is promised, then missed", "Material was not checked before promising"],
  ["Line stops halfway through a batch", "A packing item ran out (a label, a cap)"],
  ["“Where is my order?” calls every day", "No one can see which stage each order is at"],
  ["Batch cost differs from the quote", "Actual consumption is not recorded per batch"],
  ["Planner works late every night", "The plan lives in one person’s spreadsheet"],
] as const;

export default function ProductionPlanningAndControlGuide() {
  return (
    <article className="blog-prose">
      <p className="blog-lead">
        <strong>
          Production planning and control (PPC) is deciding what to make, when, with which materials, and then checking
          that it actually happens.
        </strong>{" "}
        Planning sets the schedule and secures materials; control tracks progress and fixes slips before the customer
        notices. In many Indian plants the same function is called PPIC, production planning and inventory control,
        because materials are where most plans break.
      </p>

      <hr className="blog-rule" />

      <h2>The steps of PPC</h2>
      <ol>
        <li>
          <strong>Order intake.</strong> What has the customer ordered, how many, by when.
        </li>
        <li>
          <strong>Material planning.</strong> Explode the bill of materials and check raw and packing material against
          stock.
        </li>
        <li>
          <strong>Purchase.</strong> Raise purchase requests for shortages, early enough to arrive before production.
        </li>
        <li>
          <strong>Routing and capacity.</strong> Decide which line or machine, and whether it is free.
        </li>
        <li>
          <strong>Scheduling.</strong> Put the job on a date and a shift.
        </li>
        <li>
          <strong>Dispatching work.</strong> Issue material and release the work order to the floor.
        </li>
        <li>
          <strong>Follow-up.</strong> Track each stage; flag delays.
        </li>
        <li>
          <strong>Close-out.</strong> Record output, yield and scrap; move goods to finished stock.
        </li>
      </ol>
      <p>Steps 1 to 5 are planning; 6 to 8 are control.</p>

      <h2>Where PPC breaks in small plants</h2>
      <div className="blog-table-wrapper">
        <table className="blog-table">
          <thead>
            <tr>
              <th>Symptom</th>
              <th>Usual cause</th>
            </tr>
          </thead>
          <tbody>
            {FAILURES.map(([symptom, cause]) => (
              <tr key={symptom}>
                <td>{symptom}</td>
                <td>{cause}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>Documents PPC runs on</h2>
      <ul>
        <li>
          <strong>Bill of materials (BOM):</strong> every raw and packing item per unit, including packaging.
        </li>
        <li>
          <strong>Work or production order:</strong> what to make, how many, by when.
        </li>
        <li>
          <strong>Material requisition:</strong> what the floor needs from stores.
        </li>
        <li>
          <strong>Purchase request and order:</strong> for shortages.
        </li>
        <li>
          <strong>Batch record:</strong> what was actually used, by whom, with QC results.
        </li>
      </ul>

      <h2>A simple control routine</h2>
      <p>You don&apos;t need advanced scheduling software to control production better. Start with this:</p>
      <ol>
        <li>Before promising any date, check every BOM line against free stock.</li>
        <li>Every morning, review all open orders by stage, oldest first.</li>
        <li>Anything stuck at the same stage for more than a day gets an owner and a new date.</li>
        <li>Record actual material issued per batch, not just the planned quantity.</li>
        <li>Once a week, compare planned and actual dates and find the stage that slips most often.</li>
      </ol>

      <hr className="blog-rule" />

      <h2>How Zoveto PPIC works</h2>
      <p>
        Zoveto PPIC follows each order through nine stages: planning, purchase, procurement, material testing,
        production, filling, packaging, finished goods and dispatch. Planning reads the order&apos;s formula and
        packaging BOM and checks raw and packing material against live stock before a date is promised. Shortages raise
        purchase requests linked to the right stock item. Several orders on the same formula can run side by side, and
        bulk production can be split into batches that each carry their own BOM, material issue and QC. It is built for
        cosmetics, personal care and FMCG manufacturers, and connects to inventory, purchase and finance in the same
        system.
      </p>
      <p>
        See the nine-stage tracker on the <Link href="/ppic-software">PPIC software page</Link>, or the plant workspace
        on the <Link href="/industries/manufacturing">manufacturing page</Link>. For receiving, QC hold and lot
        traceability, read{" "}
        <Link href="/blog/grn-qc-hold-batch-traceability-indian-manufacturers">
          GRN, QC hold and batch traceability
        </Link>
        .
      </p>

      <h2>Frequently asked questions</h2>
      <div className="blog-faq">
        <details className="blog-faq__item">
          <summary className="blog-faq__question">What is the difference between PPC and PPIC?</summary>
          <p className="blog-faq__answer">
            PPC covers planning and controlling production. PPIC adds inventory control explicitly, which matters when
            material shortages are the main reason plans fail.
          </p>
        </details>
        <details className="blog-faq__item">
          <summary className="blog-faq__question">What are the objectives of production planning and control?</summary>
          <p className="blog-faq__answer">
            Delivering on the promised date, using materials and capacity well, keeping stock low without stopping
            lines, and knowing the real cost of each batch.
          </p>
        </details>
        <details className="blog-faq__item">
          <summary className="blog-faq__question">Can a small plant run PPC in Excel?</summary>
          <p className="blog-faq__answer">
            For a few products, yes. It breaks when several orders share materials, because the sheet cannot see what
            another order has already reserved.
          </p>
        </details>
      </div>
    </article>
  );
}
