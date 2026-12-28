// /app/blog/_posts/dealer-credit-limit-overdue-receivables-control-india.tsx

import React from "react";
import Link from "next/link";

const AGEING = [
  ["Not yet due", "Invoice date plus agreed credit days is still in the future", "Normal follow-up, no hold"],
  ["1 to 14 days overdue", "Just past due", "Sales reminder, confirm receipt or dispute"],
  ["16 to 30 days overdue", "Slipping", "Credit watch: new orders need a named release"],
  ["31 to 60 days overdue", "Material overdue", "Credit hold on further dispatch unless finance agrees"],
  ["Over 60 days overdue", "Collection risk", "Stop supply, escalate, and review the limit itself"],
] as const;

const HOLD_RULES = [
  [
    "Over credit limit",
    "Open invoices plus the new order exceed the dealer limit",
    "Hold the order until payment, a written limit increase, or a reduced quantity",
  ],
  [
    "Over credit days",
    "Any invoice is older than the agreed days, even if the rupee limit is free",
    "Hold further dispatch until the overdue invoice is cleared or finance releases it",
  ],
  [
    "Broken promise",
    "The dealer committed a payment date and missed it",
    "Treat as overdue even if the original due date was later",
  ],
  [
    "Disputed invoice",
    "Quantity, rate or scheme is contested",
    "Keep the dispute visible; do not hide it inside a generic outstanding figure",
  ],
] as const;

export default function DealerCreditLimitOverdueReceivablesControlIndia() {
  return (
    <article className="blog-prose">
      <p className="blog-lead">
        <strong>
          Dealer credit control is the decision, before goods leave, whether this customer may receive more stock
          on credit. Overdue receivables control is the follow-up after the invoice, until the money is in the bank.
        </strong>{" "}
        Indian wholesale distributors often keep the limit in someone&apos;s head, the outstanding in a notebook,
        and the reminder in a personal WhatsApp thread. Sales then releases an order because the dealer is regular,
        and finance discovers the overdue amount at month end.
      </p>
      <p>
        This guide covers dealer credit limits, AR ageing, credit hold discipline, and a follow-up routine that
        does not depend on who remembers. If outstanding currently lives in a sheet, start with the free{" "}
        <Link href="/templates">dealer credit outstanding and follow-up tracker</Link>. The software loop from
        order to collection is on{" "}
        <Link href="/order-to-cash-software-india">order to cash software for distributors</Link>.
      </p>

      <hr className="blog-rule" />

      <h2>Why credit limits fail in wholesale distribution</h2>
      <p>
        A credit limit is useful only if someone can see it at the moment of release. In many MSME distribution
        businesses the limit was agreed years ago, never written next to the customer, or written on a sheet that
        sales does not open. The warehouse is told to dispatch because the order is ready. The overdue list is
        prepared later for the owner.
      </p>
      <p>The usual leaks are specific:</p>
      <ul>
        <li>The limit is a rupee figure, but nobody checks credit days. A dealer can be inside the limit and still 45 days late.</li>
        <li>Open orders are ignored. The ledger shows yesterday&apos;s invoices, while today&apos;s dispatch will add more.</li>
        <li>Collections sit with the salesperson who booked the order, so overdue amounts become a relationship issue rather than a company list.</li>
        <li>Credit notes and returns are delayed, so the dealer withholds payment against a balance neither side can explain.</li>
        <li>A hold is lifted on a phone call and never recorded, so the next order repeats the exception.</li>
      </ul>
      <p>
        Credit control is not a lack of trust in dealers. It is a way to keep supply, outstanding and cash on the
        same customer record.
      </p>

      <h2>What a usable dealer credit limit contains</h2>
      <p>Write these fields on every dealer who buys on credit:</p>
      <ul>
        <li>
          <strong>Credit limit in rupees:</strong> the maximum open exposure you will carry.
        </li>
        <li>
          <strong>Credit days:</strong> the number of days after invoice date by which payment is due.
        </li>
        <li>
          <strong>Current outstanding:</strong> unpaid invoices, including those not yet due.
        </li>
        <li>
          <strong>Overdue outstanding:</strong> the part already past credit days.
        </li>
        <li>
          <strong>Open orders not yet invoiced:</strong> exposure you have already promised.
        </li>
        <li>
          <strong>Hold status:</strong> clear, watch, or hold, with the reason.
        </li>
        <li>
          <strong>Last promise to pay:</strong> date and amount the dealer committed.
        </li>
      </ul>
      <p>
        Available credit is not the limit minus yesterday&apos;s ledger. It is the limit minus outstanding minus
        open orders you intend to invoice. If sales cannot see that figure, the limit is decorative.
      </p>

      <h2>AR ageing that sales and finance can both use</h2>
      <p>
        Ageing is the outstanding split by how late it is. A single overdue total hides whether the problem is a
        missed Friday payment or a balance that has sat for two months. Use buckets that match how you actually
        chase:
      </p>
      <div className="blog-table-wrapper">
        <table className="blog-table">
          <thead>
            <tr>
              <th>Bucket</th>
              <th>Meaning</th>
              <th>Usual action</th>
            </tr>
          </thead>
          <tbody>
            {AGEING.map(([bucket, meaning, action]) => (
              <tr key={bucket}>
                <td>{bucket}</td>
                <td>{meaning}</td>
                <td>{action}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        Adjust the day bands to your trade. What matters is that every open invoice sits in one bucket, the
        bucket drives the next action, and a dealer in the older buckets cannot receive a fresh dispatch without
        a named release.
      </p>

      <h2>Credit hold discipline</h2>
      <p>
        A credit hold is a stop on further supply. It works only if the warehouse can see it before picking, and
        if lifting it leaves a record. Use a small rule set:
      </p>
      <div className="blog-table-wrapper">
        <table className="blog-table">
          <thead>
            <tr>
              <th>Trigger</th>
              <th>How you recognise it</th>
              <th>What happens next</th>
            </tr>
          </thead>
          <tbody>
            {HOLD_RULES.map(([trigger, recognise, next]) => (
              <tr key={trigger}>
                <td>{trigger}</td>
                <td>{recognise}</td>
                <td>{next}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        Decide who may release a hold. In most MSME teams that is the owner or finance, not the salesperson who
        wants the order to move. Record the release, the reason and the date. An unrecorded exception becomes the
        new unofficial policy.
      </p>
      <p>
        Partial payments need the same discipline. If a dealer pays part of an overdue invoice, reduce the
        outstanding, keep the remainder in the correct ageing bucket, and do not treat the account as clear.
      </p>

      <h2>A daily and weekly receivables routine</h2>
      <p>
        <strong>Every morning, finance or the owner reviews:</strong>
      </p>
      <ul>
        <li>Dealers on hold, and any dispatch waiting for release.</li>
        <li>Invoices that became overdue overnight.</li>
        <li>Promises to pay that fall due today.</li>
        <li>Receipts from yesterday that still need matching to invoices.</li>
      </ul>
      <p>
        <strong>Every week, sales and finance review:</strong>
      </p>
      <ul>
        <li>Ageing by dealer, oldest bucket first.</li>
        <li>Dealers whose outstanding is rising while orders continue.</li>
        <li>Disputes older than a week.</li>
        <li>Limits that no longer match the dealer&apos;s buying pattern, up or down.</li>
        <li>Accounts that should move from watch to hold, or from hold back to clear.</li>
      </ul>
      <p>
        The free{" "}
        <Link href="/templates">dealer outstanding follow-up tracker</Link> is built for this routine: open
        invoices, due dates, overdue days, ageing buckets and the next follow-up. Use it until the same list is
        produced from posted invoices and receipts.
      </p>

      <h2>How credit should sit inside order to cash</h2>
      <p>
        Credit is not a finance report that sales sees after the truck has left. The sequence that keeps
        receivables collectable is:
      </p>
      <ol>
        <li>Capture the dealer order.</li>
        <li>Check limit, credit days, overdue amount and hold status.</li>
        <li>Release, reduce or hold the order, with a record of the decision.</li>
        <li>Reserve stock only for a released order.</li>
        <li>Dispatch and invoice what shipped.</li>
        <li>Place the invoice on the dealer&apos;s outstanding with a due date.</li>
        <li>Collect, match the receipt, and update ageing.</li>
      </ol>
      <p>
        If step 2 happens after step 5, you are collecting a problem you chose to create. If step 6 lives in a
        separate sheet from step 5, the outstanding will lag the invoices.
      </p>
      <p>
        <Link href="/">Zoveto</Link> is a standalone Company Operating System for Indian manufacturers,
        distributors and traders. Credit posture, sales orders, dispatch, GST invoices and receivables post to
        one customer record, so a hold is visible before goods leave. The distributor operating model is on{" "}
        <Link href="/erp-software-distributors-india">ERP software for distributors in India</Link>.
      </p>

      <h2>What to check in a software demo</h2>
      <ul>
        <li>Can you set both a rupee limit and credit days on the dealer?</li>
        <li>Does a new order show outstanding, overdue amount and open orders together?</li>
        <li>Can the warehouse see a hold before picking?</li>
        <li>Is a hold release recorded with a person and a reason?</li>
        <li>Does ageing update when a receipt is matched?</li>
        <li>Can sales see the same overdue list finance uses?</li>
      </ul>
      <p>
        Bring one dealer who is currently overdue and one who is close to the limit. A demo that never uses your
        outstanding will not show whether credit hold is real.
      </p>

      <h2>Who this is for</h2>
      <ul>
        <li>Wholesale distributors and stockists who sell to dealers on credit</li>
        <li>Teams whose outstanding currently lives in a notebook, Excel or WhatsApp</li>
        <li>Owners who discover overdue amounts after goods have already left</li>
        <li>Finance teams that need ageing, holds and collections on the same customer record as sales</li>
      </ul>
      <p>
        A cash-only counter with no dealer credit does not need this control. The problem starts when goods leave
        before payment and more than one person can release an order.
      </p>

      <hr className="blog-rule" />

      <h2>How to start</h2>
      <p>
        Download the <Link href="/templates">free dealer credit outstanding tracker</Link>, list your overdue
        dealers, and mark who should already be on hold. Then{" "}
        <Link href="/contact#demo">book a founder-led walkthrough</Link> of about 20 minutes and bring one of
        those accounts. Qualified teams get a 14-day free trial on the plan they choose.
      </p>
      <p>
        Related: <Link href="/order-to-cash-software-india">order to cash software for distributors</Link>,{" "}
        <Link href="/templates">Excel templates for stock, dispatch and outstanding follow-up</Link>,{" "}
        <Link href="/erp-software-distributors-india">ERP software for distributors in India</Link> and{" "}
        <Link href="/blog/order-to-cash-software-for-msme-distributors">order to cash process guide</Link>.
      </p>

      <h2>Frequently asked questions</h2>
      <div className="blog-faq">
        <details className="blog-faq__item">
          <summary className="blog-faq__question">What is a dealer credit limit?</summary>
          <p className="blog-faq__answer">
            A dealer credit limit is the maximum open exposure you will carry for that customer, usually combined
            with credit days. It should be checked before a new order is released, including outstanding and open
            orders already promised.
          </p>
        </details>
        <details className="blog-faq__item">
          <summary className="blog-faq__question">What is AR ageing for a distributor?</summary>
          <p className="blog-faq__answer">
            AR ageing splits unpaid invoices by how late they are, for example not yet due, 1 to 14 days, 16 to 30
            days, 31 to 60 days, and over 60 days. Each bucket should drive a follow-up or a hold.
          </p>
        </details>
        <details className="blog-faq__item">
          <summary className="blog-faq__question">When should a dealer be put on credit hold?</summary>
          <p className="blog-faq__answer">
            Put a dealer on hold when a new order would exceed the rupee limit, when invoices are past agreed
            credit days, or when a promise to pay was missed. The warehouse should see the hold before picking.
          </p>
        </details>
        <details className="blog-faq__item">
          <summary className="blog-faq__question">Who should be allowed to release a credit hold?</summary>
          <p className="blog-faq__answer">
            In most MSME distribution teams the owner or finance releases a hold, not the salesperson who booked
            the order. The release should record the person, the reason and the date.
          </p>
        </details>
        <details className="blog-faq__item">
          <summary className="blog-faq__question">How do we try Zoveto on our dealer outstanding?</summary>
          <p className="blog-faq__answer">
            Book a founder-led walkthrough of about 20 minutes and bring one overdue dealer and one dealer near
            the credit limit. Qualified teams get a 14-day free trial on the plan they choose.
          </p>
        </details>
      </div>
    </article>
  );
}
