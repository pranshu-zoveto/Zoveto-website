// /app/blog/_posts/cosmetic-batch-records-what-to-capture.tsx

import React from "react";
import Link from "next/link";

const RECORD = [
  ["Identity", "Product name, batch number, batch size, formula version used, start and finish dates"],
  ["Materials", "Each ingredient and packing material, quantity planned and quantity actually used, supplier lot numbers"],
  ["Process", "Steps followed, equipment used, temperatures and mixing times where they matter, who did each step"],
  ["In-process checks", "pH, viscosity, appearance, fill weight: the result, the limit, and who checked"],
  ["Finished product", "QC result and release decision, units filled and packed, yield against the batch size"],
  ["Packing and label", "Artwork version, batch number, manufacturing and expiry dates printed on the pack"],
  ["Deviations", "Anything that went differently, what was done about it, and who approved it"],
] as const;

export default function CosmeticBatchRecordsWhatToCapture() {
  return (
    <article className="blog-prose">
      <p className="blog-lead">
        <strong>
          A batch record should let anyone answer one question months later: exactly what went into this batch, who
          made it, and was it checked?
        </strong>{" "}
        For a cosmetics plant that means recording the formula version, every raw material lot, the process and
        in-process checks, the QC result and the packing details against a single batch number. If those live in five
        registers and a WhatsApp group, the record exists, but nobody can find it when a customer or an inspector asks.
      </p>

      <hr className="blog-rule" />

      <h2>Why batch records matter</h2>
      <ul>
        <li>
          <strong>Complaints and recalls:</strong> when a customer reports a problem, the batch number on the pack should
          lead you to every lot and step behind it in minutes, not days.
        </li>
        <li>
          <strong>Repeatability:</strong> a good batch is only repeatable if you know exactly what was done.
        </li>
        <li>
          <strong>Brand clients:</strong> third-party manufacturers are asked for batch history by the brands they make
          for.
        </li>
        <li>
          <strong>The licence:</strong> in India, the Cosmetics Rules, 2020, as amended in July 2025 (G.S.R. 513),
          require licensed manufacturers to keep records of each batch made and tested and of the raw materials used and
          tested. Paper or electronic records are both allowed. Check the exact particulars and retention period with the
          notification and your licence conditions; this article is not legal advice.
        </li>
      </ul>

      <h2>What to capture for every batch</h2>
      <div className="blog-table-wrapper">
        <table className="blog-table">
          <thead>
            <tr>
              <th>Section</th>
              <th>What to record</th>
            </tr>
          </thead>
          <tbody>
            {RECORD.map(([section, what]) => (
              <tr key={section}>
                <td>{section}</td>
                <td>{what}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>Where batch records usually break</h2>
      <ul>
        <li>
          <strong>The wrong formula version:</strong> the floor works from last week&apos;s printout after a change was
          approved.
        </li>
        <li>
          <strong>Lots not written down:</strong> the record says &quot;glycerin&quot;, not which lot of glycerin.
        </li>
        <li>
          <strong>Planned equals actual:</strong> the record copies the formula quantities instead of what was weighed.
        </li>
        <li>
          <strong>Checks without names:</strong> a pH value with no time and no initials.
        </li>
        <li>
          <strong>Packing separated from making:</strong> the batch is filled days later and the link to the label
          artwork is lost.
        </li>
      </ul>

      <h2>A simple routine that works</h2>
      <ol>
        <li>Open the batch record from the approved formula version, never from a copy.</li>
        <li>Issue raw materials against the batch and note each lot as it is issued.</li>
        <li>Record in-process checks at the time they are done, with a name.</li>
        <li>Hold the batch until QC releases it; do not pack or dispatch before.</li>
        <li>Print the batch number, manufacturing date and expiry date from the same record that goes on the pack.</li>
        <li>Review deviations weekly, not only when something goes wrong.</li>
      </ol>

      <hr className="blog-rule" />

      <h2>How Zoveto helps</h2>
      <p>
        In Zoveto, production starts from an approved formula version with its ingredient percentages, density and cost;
        approved versions are locked, and any change becomes a new draft that has to be approved again. Artwork goes
        through a maker and a checker before it can be printed, and the packaging BOM is built from it. The nine-stage{" "}
        <Link href="/ppic-software">PPIC tracker</Link> shows where every batch is, shortages raise a purchase request,
        and finished batches carry manufacturing and expiry dates so stock is picked first-expiry-first. Zoveto does not
        replace your regulatory documentation or certify compliance; it keeps the data behind your batch records in one
        place.
      </p>
      <p>
        See the <Link href="/industries/cosmetics-fmcg">cosmetics and FMCG workflow</Link>, or read how{" "}
        <Link href="/blog/cosmetic-formulation-management">formula management</Link> works.
      </p>

      <h2>Frequently asked questions</h2>
      <div className="blog-faq">
        <details className="blog-faq__item">
          <summary className="blog-faq__question">What is a batch manufacturing record in cosmetics?</summary>
          <p className="blog-faq__answer">
            The record of how one batch was made: the formula version, materials and lots used, process steps, checks,
            QC result and packing details, all against one batch number.
          </p>
        </details>
        <details className="blog-faq__item">
          <summary className="blog-faq__question">Can batch records be kept electronically?</summary>
          <p className="blog-faq__answer">
            Under the Cosmetics Rules as amended in July 2025, records may be kept in paper or electronic form. Confirm
            what your licensing authority expects.
          </p>
        </details>
        <details className="blog-faq__item">
          <summary className="blog-faq__question">What is batch traceability?</summary>
          <p className="blog-faq__answer">
            Being able to go from a batch number on a pack back to every raw material lot and step behind it, and forward
            to every customer who received it.
          </p>
        </details>
      </div>
    </article>
  );
}
