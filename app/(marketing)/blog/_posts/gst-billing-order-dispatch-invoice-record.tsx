// /app/blog/_posts/gst-billing-order-dispatch-invoice-record.tsx

import React from "react";
import Link from "next/link";

export default function GstBillingOrderDispatchInvoiceRecord() {
  return (
    <article className="blog-prose">
      <p className="blog-lead">When a GST invoice is wrong, the mistake is often blamed on the billing step. In many distribution businesses, it started earlier: an order that was changed on a phone call, a dispatch that went out short, or a return that was never logged.</p>
      <p>This guide looks at GST billing from the order onwards, and at the checks that keep the invoice, the dispatch and the books in agreement.</p>
      <h2>Where billing mismatches usually begin</h2>
      <p><strong>The order changes after it is confirmed.</strong> A customer adds an item on WhatsApp, or reduces a quantity. If the change lives only in the chat, the invoice may follow the original order.</p>
      <p><strong>Dispatch and invoice quantities differ.</strong> Goods leave the godown from a handwritten list, and the invoice is typed later by someone else. Picked, dispatched and invoiced quantities can disagree by the end of the day.</p>
      <p><strong>Returns are logged late.</strong> A sales return happens at the counter or on delivery, but the credit note is created weeks later, or not at all.</p>
      <p><strong>Goods receipts are entered late.</strong> Purchases arrive, but the receipt is recorded days later, which delays the purchase record your accountant works from.</p>
      <p><strong>Month-end becomes a matching exercise.</strong> The accountant receives exports, spreadsheets and photos of registers, and spends days working out which invoices went out and which payments came in.</p>
      <h2>The records that should connect</h2>
      <p>For each sale, a distributor should be able to trace:</p>
      <ol>
        <li><strong>The confirmed order:</strong> customer, items, quantities and agreed prices.</li>
        <li><strong>The dispatch:</strong> what actually left, and when.</li>
        <li><strong>The GST invoice:</strong> raised from what was dispatched, with the correct GST details.</li>
        <li><strong>The e-invoice (IRN)</strong>, where e-invoicing applies to your business.</li>
        <li><strong>The e-way bill</strong>, where the movement of goods requires one.</li>
        <li><strong>The payment receipt</strong>, recorded against the invoice it pays.</li>
        <li><strong>Any return and credit note</strong>, linked to the original invoice.</li>
      </ol>
      <p>If each of these is created separately and retyped, every handover is a chance for the numbers to drift.</p>
      <h2>A monthly self-check</h2>
      <p>At month-end, pick ten invoices at random and check:</p>
      <ul>
        <li>Does each invoice match its dispatch in items and quantities?</li>
        <li>Does each dispatch match its confirmed order, or is there a recorded change?</li>
        <li>Are returns linked to credit notes?</li>
        <li>Is each payment receipt recorded against the right invoice?</li>
        <li>Can your accountant see all of this without asking you for files?</li>
      </ul>
      <p>The free <Link href="/templates">Dispatch vs GST Invoice Checklist</Link> on our templates page helps with the second check.</p>
      <h2>What Zoveto does</h2>
      <p>Zoveto is a Company Operating System for growing businesses. It includes GST invoicing, e-invoicing and e-way bills, and keeps them connected to the order and dispatch they come from.</p>
      <ul>
        <li>A posted sales invoice shows what happens next, who it waits on, and the payment due date, so collections are tracked from the invoice itself.</li>
        <li>Customer ledger screens show opening and closing balances, debits, credits and overdue amounts, with each movement linked to its invoice or receipt.</li>
        <li>Goods receipts are linked to their purchase orders, so purchases are recorded when goods arrive.</li>
      </ul>
      <p>Your GST settings, rates and filing remain your business's and your CA's responsibility. The goal of connected records is to reduce retyping and make mismatches visible earlier, not to replace your accountant's review. For a fuller look at billing features, see <Link href="/gst-billing-software-india">GST billing software with inventory</Link>.</p>
      <h2>Frequently asked questions</h2>
      <div className="blog-faq">
        <details className="blog-faq__item">
          <summary className="blog-faq__question">Is a billing app enough for a distributor?</summary>
          <p className="blog-faq__answer">If you raise a few invoices a day from a counter, it may be. If invoices depend on what the godown actually picked, on customer credit or on returns, the errors usually come from gaps between tools.</p>
        </details>
        <details className="blog-faq__item">
          <summary className="blog-faq__question">Does connected billing remove the need for a CA?</summary>
          <p className="blog-faq__answer">No. It gives your CA cleaner records through the month, so month-end is less about matching files.</p>
        </details>
        <details className="blog-faq__item">
          <summary className="blog-faq__question">What should I ask in a demo?</summary>
          <p className="blog-faq__answer">Ask to follow one order from confirmation to dispatch, GST invoice, e-way bill where applicable, and payment receipt. Ask where a change to the order is recorded.</p>
        </details>
      </div>

      <hr className="blog-rule" />
      <p>Related: <Link href="/gst-billing-software-india">GST billing software</Link>,{" "}<Link href="/modules/finance">finance module</Link>,{" "}<Link href="/templates">free Excel templates for distributors</Link></p>
      <p>Bring one recent order and its invoice to a 20-minute demo, and see how they connect. <Link href="/contact#demo">Book a demo</Link>. Every plan starts with a 14-day free trial.</p>
    </article>
  );
}
