// /app/blog/_posts/multi-godown-inventory-reconciliation-india.tsx

import React from "react";
import Link from "next/link";

const CAUSES = [
  [
    "Transfer posted in one godown only",
    "Stock leaves the main godown on a challan. The branch sheet is updated the next day, or not at all.",
    "Books show stock in transit or still at source. The receiving godown already sold some of it.",
  ],
  [
    "Sale reserved in one place, picked in another",
    "Sales confirms from a combined total. The picker takes units from whichever godown is closer.",
    "One location goes negative on paper. The other still shows stock that has already left.",
  ],
  [
    "GRN delayed after goods arrive",
    "The truck is unloaded. The purchase voucher is entered when the bill arrives, sometimes days later.",
    "Physical stock is higher than the books. Sales cannot see the new units, or sees them twice after a later entry.",
  ],
  [
    "Short pick settled at the gate",
    "The order was for 40 cartons. 36 left. The difference is written on the LR copy.",
    "The invoice and the books still carry 40. The godown count is 36 short of what accounts believes.",
  ],
  [
    "Returns put back without a credit note",
    "A dealer returns damaged goods. The warehouse puts them on a shelf. Accounts hears about it at month end.",
    "Physical stock rises. The books and the customer ledger stay unchanged until someone reconstructs the return.",
  ],
  [
    "Damage, expiry or sample issue with no adjustment",
    "Broken cartons, expired lots and samples for a dealer visit leave the bin without a posted movement.",
    "The physical count is lower than the books. The gap is treated as theft or a counting error.",
  ],
] as const;

const COUNT_STEPS = [
  "Freeze movements for the SKUs you are counting, or count after the last dispatch of the day.",
  "Count by location, then by bin. Do not start from a combined company total.",
  "Record batch or lot where the goods carry one. A quantity without a lot cannot explain an expiry write-off later.",
  "Separate saleable stock, QC hold, damaged stock and goods already picked but not dispatched.",
  "Compare the count to the posted book quantity for that location, not to yesterday's Excel extract.",
  "Give every variance a reason: transfer, short pick, unposted GRN, return, damage, wrong unit, or count error.",
  "Post the adjustment with a named person and a date. A silent correction hides the cause and the gap returns.",
] as const;

export default function MultiGodownInventoryReconciliationIndia() {
  return (
    <article className="blog-prose">
      <p className="blog-lead">
        <strong>
          Multi-godown stock mismatch is the gap between what the books say you hold and what each warehouse can
          actually pick.
        </strong>{" "}
        In Indian distribution businesses the books often sit in one file, each godown keeps its own sheet or register,
        and transfers, short picks and delayed GRNs are explained later on WhatsApp. Month-end reconciliation then
        becomes a hunt for missing cartons instead of a check of posted movements.
      </p>
      <p>
        This guide is for distributors, stockists and traders who hold stock in more than one godown, branch or site.
        It covers why books and warehouse counts drift, how to run a physical stock reconciliation that finds the
        cause, and what multi-godown inventory software in India has to record if the gap is to stay closed. If you
        still count by hand, start with the free{" "}
        <Link href="/templates">books vs godown stock reconciliation sheet</Link>.
      </p>

      <hr className="blog-rule" />

      <h2>What books vs godown stock mismatch actually looks like</h2>
      <p>
        The mismatch is rarely one dramatic error. It is a stack of small, ordinary events that never posted to the
        same record:
      </p>
      <ul>
        <li>The main godown shows 80 boxes. The branch godown shows 55. Sales promised 120 from the combined total.</li>
        <li>A transfer challan left the source godown on Tuesday. The receiving godown counted the goods on Thursday.</li>
        <li>Accounts posted a purchase against the supplier bill. The warehouse received a short quantity.</li>
        <li>A picker substituted a nearby SKU. The invoice still carries the original item.</li>
        <li>Two branches give two answers when a dealer asks, &quot;How many can you send today?&quot;</li>
      </ul>
      <p>
        Until those events post as movements, the book quantity is a story about what should have happened. The
        physical count is a story about what did happen. Reconciliation is the work of making those two stories name
        the same cartons, in the same godown, on the same day.
      </p>

      <h2>Why multi-godown businesses drift faster than single-location shops</h2>
      <p>
        A single counter can sometimes survive on memory. A distributor with a main godown, a branch and goods in
        transit cannot. Availability is often read as one company total, so a sales order is confirmed even when the
        promised units sit in the wrong city. Transfers are treated as paperwork rather than as two movements: an
        issue from the source and a receipt at the destination, with in-transit stock visible in between. The books
        are updated from invoices and bills, while the godown is updated from physical work. Those two clocks do not
        tick together unless dispatch, GRN and transfer post to one inventory record.
      </p>
      <p>
        GST makes the split more expensive. An invoice, an e-way bill and a stock ledger that disagree on quantity
        or location create questions at filing time and at the next physical count. Record the movement when the
        goods move.
      </p>

      <h2>The usual causes, and how each one shows up</h2>
      <div className="blog-table-wrapper">
        <table className="blog-table">
          <thead>
            <tr>
              <th>Cause</th>
              <th>What happens on the floor</th>
              <th>How the books and the godown diverge</th>
            </tr>
          </thead>
          <tbody>
            {CAUSES.map(([cause, floor, gap]) => (
              <tr key={cause}>
                <td>{cause}</td>
                <td>{floor}</td>
                <td>{gap}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        When you investigate a variance, start with this table before you blame the count. Most Indian MSME
        distributors find that the count was roughly right and the posting was late, partial or missing.
      </p>

      <h2>A physical stock reconciliation you can run this week</h2>
      <p>
        A wall-to-wall annual count finds problems months late. A location-wise cycle count finds them while the
        challan, the picker and the driver can still be asked. Use this sequence for the SKUs that move every day,
        then extend it.
      </p>
      <ol>
        {COUNT_STEPS.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
      <p>
        Keep the working paper even after you move to software. The free{" "}
        <Link href="/templates">books vs godown reconciliation template</Link> records book quantity, physical
        quantity, difference and reason, which is the same discipline a system later posts automatically. The point
        of the sheet is to stop treating every gap as a single unexplained number.
      </p>

      <h2>What to check on a transfer between godowns</h2>
      <p>
        Transfers create more multi-godown mismatch than sales, because both locations can believe they own the
        stock. A clean transfer has five facts:
      </p>
      <ul>
        <li>Source location, destination location and the document number.</li>
        <li>Quantity issued, with batch or lot where used.</li>
        <li>Date and time the goods left the source godown.</li>
        <li>In-transit quantity until the destination posts a receipt.</li>
        <li>Quantity received, including shortage or damage on arrival.</li>
      </ul>
      <p>
        If the source reduces stock and the destination increases stock on the same day with no in-transit state,
        a truck that takes two days will make both counts wrong. If only the source posts, the company total falls
        while the goods still exist. If only the destination posts, the company total rises. Reconciliation has to
        see all three states: at source, in transit, and at destination.
      </p>

      <h2>Reserved stock, free stock and what sales is allowed to promise</h2>
      <p>
        Many mismatches begin as a sales promise, not as a warehouse error. Sales looks at on-hand stock. The
        godown looks at free stock after reservations, QC hold and picks already in progress. Those are different
        numbers.
      </p>
      <p>
        For each location, the useful view is on-hand, reserved, on QC hold, and free to promise. A sales order
        should reserve stock at the godown that will actually pick it. If the order is later picked short, the
        reservation, the dispatch and the invoice must all follow the short quantity. Otherwise the books keep the
        original promise and the warehouse keeps the physical remainder.
      </p>
      <p>
        This is also why a combined dashboard total is not enough. A distributor needs stock by location, with
        transfers and reservations visible, before anyone confirms a delivery date. The warehouse page on{" "}
        <Link href="/warehouse-management-system-india">warehouse management for Indian godowns</Link> covers GRN,
        QC hold, bins, picking and cycle counts in that operating sequence.
      </p>

      <h2>How multi-godown inventory software should close the gap</h2>
      <p>
        Software helps when it becomes the place movements are posted, not a second report built from exports.
        For an Indian distributor, check these points in a demo, using your own item and two of your own godowns:
      </p>
      <ul>
        <li>Stock is stored by location, with in-transit quantity on transfers.</li>
        <li>A sales order reserves stock at a named godown.</li>
        <li>GRN posts received quantity against the purchase order, including shorts and damage.</li>
        <li>QC hold stock cannot be promised or picked as saleable.</li>
        <li>A short pick changes the dispatched quantity before the GST invoice is raised.</li>
        <li>Cycle counts create a variance with a reason, not a silent overwrite.</li>
        <li>The same posted movement is what accounts and the warehouse both read.</li>
      </ul>
      <p>
        <Link href="/">Zoveto</Link> is a standalone Company Operating System for Indian manufacturers,
        distributors and traders. Inventory, warehouse work, dispatch, GST invoicing and the books post to one
        record. Stock by location, reservation at sales order, GRN against purchase order, and invoices from what
        actually shipped are part of that record. The distributor operating model is described on{" "}
        <Link href="/erp-software-distributors-india">ERP software for distributors in India</Link>.
      </p>
      <p>
        Take one SKU that moved yesterday across two locations. Ask the system to show opening quantity, receipts,
        transfers, reservations, dispatches, returns and closing quantity for each godown. If that trail cannot be
        produced without rebuilding it in a spreadsheet, the mismatch will return after the next count.
      </p>

      <h2>A month-end checklist for books vs warehouse</h2>
      <ul>
        <li>Every godown has a closing count for the SKUs you agreed to control tightly.</li>
        <li>Open transfers are listed as in transit, with source and destination named.</li>
        <li>GRNs pending against goods already unloaded are posted or listed as exceptions.</li>
        <li>QC hold, damage and expiry are separated from saleable stock.</li>
        <li>Short picks from the month have matching invoice quantities.</li>
        <li>Returns have both a stock receipt and a credit note, or a documented reason they do not.</li>
        <li>Adjustments have a person, a date and a cause. Unexplained adjustments are investigated, not rolled forward.</li>
      </ul>
      <p>
        Run this checklist before you lock the month. A clean closing stock figure that nobody can explain by
        location will not survive the next dealer order.
      </p>

      <h2>Who this is for</h2>
      <ul>
        <li>Distributors and stockists holding the same SKU in more than one godown or branch</li>
        <li>Traders whose books and physical count disagree at month end</li>
        <li>Teams that confirm availability from a combined total or a phone call</li>
        <li>Owners who want location-wise stock, reservations and transfers on one record</li>
      </ul>
      <p>
        A single shop with one store room and a handful of SKUs can often keep this in a simple stock register.
        This guide is for teams with more than one location, picker or person promising stock.
      </p>

      <hr className="blog-rule" />

      <h2>How to start</h2>
      <p>
        Download the <Link href="/templates">free books vs godown stock reconciliation sheet</Link>, count one
        fast-moving SKU in each godown, and write the reason for every variance. Then{" "}
        <Link href="/contact#demo">book a founder-led walkthrough</Link> of about 20 minutes and bring that SKU
        plus your godown list. Qualified teams get a 14-day free trial on the plan they choose.
      </p>
      <p>
        Related: <Link href="/warehouse-management-system-india">warehouse management system for India</Link>,{" "}
        <Link href="/erp-software-distributors-india">ERP software for distributors in India</Link>,{" "}
        <Link href="/templates">Excel templates for stock, dispatch and outstanding follow-up</Link>,{" "}
        <Link href="/inventory-management-software-india">inventory management software</Link> and{" "}
        <Link href="/blog/erp-for-msme-distributors-india">ERP for MSME distributors in India</Link>.
      </p>

      <h2>Frequently asked questions</h2>
      <div className="blog-faq">
        <details className="blog-faq__item">
          <summary className="blog-faq__question">
            Why do books and godown stock disagree in a multi-godown business?
          </summary>
          <p className="blog-faq__answer">
            The usual causes are late GRNs, transfers posted in only one location, sales promised from a combined
            total, short picks settled at the gate, returns without a credit note, and damage or samples issued
            without an adjustment. The count is often closer to the truth than the books.
          </p>
        </details>
        <details className="blog-faq__item">
          <summary className="blog-faq__question">
            How should a distributor reconcile physical stock across godowns?
          </summary>
          <p className="blog-faq__answer">
            Count by location and bin, separate saleable, QC hold, damaged and already picked stock, compare each
            count to the posted book quantity for that location, and give every variance a reason before posting an
            adjustment.
          </p>
        </details>
        <details className="blog-faq__item">
          <summary className="blog-faq__question">
            What should multi-godown inventory software in India record?
          </summary>
          <p className="blog-faq__answer">
            Stock by location, in-transit quantity on transfers, reservation at the godown that will pick, GRN
            against the purchase order, QC hold, short-pick quantities before invoicing, and cycle-count variances
            with a reason.
          </p>
        </details>
        <details className="blog-faq__item">
          <summary className="blog-faq__question">Can Excel still be used for the first reconciliation?</summary>
          <p className="blog-faq__answer">
            Yes. A location-wise sheet is a sound first check. It stops working as the daily record when several
            people move stock, transfers are frequent, and sales needs free-to-promise quantities during the day.
          </p>
        </details>
        <details className="blog-faq__item">
          <summary className="blog-faq__question">How do we try Zoveto on our own godowns?</summary>
          <p className="blog-faq__answer">
            Book a founder-led walkthrough of about 20 minutes and bring one SKU, two locations and a recent
            mismatch. Qualified teams get a 14-day free trial on the plan they choose.
          </p>
        </details>
      </div>
    </article>
  );
}
