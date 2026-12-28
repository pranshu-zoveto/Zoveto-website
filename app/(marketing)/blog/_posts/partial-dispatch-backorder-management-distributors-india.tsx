// /app/blog/_posts/partial-dispatch-backorder-management-distributors-india.tsx

import React from "react";
import Link from "next/link";

const STATUSES = [
  ["Open", "Order confirmed, nothing picked yet", "Sales and warehouse"],
  ["Partially picked", "Some lines or quantities picked, rest waiting", "Warehouse"],
  ["Partially dispatched", "A shipment left; balance still owed", "Warehouse and dispatch"],
  ["Backordered", "Balance waiting on stock, transfer or purchase", "Sales with purchase"],
  ["Balance dispatched", "Remaining quantity shipped", "Warehouse and dispatch"],
  ["Closed", "Invoiced quantities match what shipped, receivable open or collected", "Accounts"],
] as const;

const FAILURES = [
  [
    "Pending quantity lives in a chat",
    "The dealer asks what is still due. Someone scrolls WhatsApp or a notebook.",
  ],
  [
    "The invoice bills the original order",
    "Accounts types the sales order quantity. The godown shipped less.",
  ],
  [
    "The second shipment has no parent",
    "The balance leaves days later as a fresh order, so the dealer and the books cannot see the original promise.",
  ],
  [
    "Stock is promised twice",
    "The unfilled balance is not reserved, so another order takes the units that arrive.",
  ],
  [
    "Credit is checked only on the first shipment",
    "The balance goes out later against an overdue account that should have been on hold.",
  ],
] as const;

export default function PartialDispatchBackorderManagementDistributorsIndia() {
  return (
    <article className="blog-prose">
      <p className="blog-lead">
        <strong>
          Partial dispatch means you ship what you can today and still owe the rest. Backorder management is how
          that remainder stays visible until it is filled, cancelled or substituted with the dealer&apos;s agreement.
        </strong>{" "}
        Indian MSME distributors hit this every week: a dealer orders 40 cartons, the godown can spare 28, and the
        balance is promised for Friday. If that remainder lives in Excel or a WhatsApp thread, the next order, the
        next invoice and the next collection all start from the wrong quantity.
      </p>
      <p>
        This guide covers partial dispatch tracking, pending sales order fulfilment, and a practical backorder
        routine for distributors who currently run orders on chat and stock in sheets. The commercial loop from
        order to collection is described on{" "}
        <Link href="/order-to-cash-software-india">order to cash software for distributors</Link>.
      </p>

      <hr className="blog-rule" />

      <h2>Why partial dispatch is normal in Indian distribution</h2>
      <p>
        Dealers rarely order only what one godown can fill in one pick. Fast movers run short. A branch holds the
        balance. A supplier delivery is due tomorrow. A scheme quantity and a billed quantity travel together.
        Partial shipment is ordinary operating work. The failure is losing the remainder.
      </p>
      <p>
        A complete sales order has three quantities that must stay distinct:
      </p>
      <ul>
        <li>
          <strong>Ordered quantity:</strong> what the dealer asked for and you accepted.
        </li>
        <li>
          <strong>Dispatched quantity:</strong> what actually left, on each shipment.
        </li>
        <li>
          <strong>Pending or backordered quantity:</strong> ordered minus dispatched, still owed or formally closed.
        </li>
      </ul>
      <p>
        If any of those three is overwritten, you cannot answer the dealer, you cannot invoice correctly, and you
        cannot see true demand. Pending quantity is demand you have already accepted. Treating it as a new enquiry
        hides both the service failure and the stock you still need.
      </p>

      <h2>Where Excel and WhatsApp lose the pending order</h2>
      <p>
        The usual pattern is familiar. The order arrives on WhatsApp. Someone types it into a sheet. The godown
        ships what is on the rack. The short quantity is written on the pick slip or mentioned in a voice note.
        Accounts invoices from the original list, or from a corrected list that nobody filed. Two days later the
        balance is shipped as if it were a new order. Collection then chases two invoices that the dealer treats as
        one promise.
      </p>
      <div className="blog-table-wrapper">
        <table className="blog-table">
          <thead>
            <tr>
              <th>Failure</th>
              <th>What the team experiences</th>
            </tr>
          </thead>
          <tbody>
            {FAILURES.map(([failure, experience]) => (
              <tr key={failure}>
                <td>{failure}</td>
                <td>{experience}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        None of these failures requires a careless team. They follow from recording the order, the pick and the
        invoice in different places, then trying to reconstruct the pending balance afterwards.
      </p>

      <h2>A status model the warehouse and sales can share</h2>
      <p>
        Partial dispatch needs a small set of statuses that everyone uses the same way. Keep the list short enough
        that the godown will actually update it.
      </p>
      <div className="blog-table-wrapper">
        <table className="blog-table">
          <thead>
            <tr>
              <th>Status</th>
              <th>Meaning</th>
              <th>Usual owner</th>
            </tr>
          </thead>
          <tbody>
            {STATUSES.map(([status, meaning, owner]) => (
              <tr key={status}>
                <td>{status}</td>
                <td>{meaning}</td>
                <td>{owner}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        Do not close an order because the first truck left. Close it when every line is either shipped, cancelled
        with a reason, or substituted with a recorded agreement. A pending line with no owner is how backorders
        age in silence.
      </p>

      <h2>How to fulfil a pending sales order without a second spreadsheet</h2>
      <ol>
        <li>
          <strong>Confirm the order against free stock by location.</strong> Record what can ship today and what
          cannot. Tell the dealer the split before the first pick, not after the truck has left.
        </li>
        <li>
          <strong>Reserve the quantity you intend to ship, and keep the balance reserved or flagged as waiting.</strong>{" "}
          If incoming stock is meant for this dealer, say so on the order. Otherwise the next salesperson will
          promise the same units.
        </li>
        <li>
          <strong>Pick and dispatch the available quantity.</strong> The pick record is the source of the dispatched
          quantity. A short pick is a warehouse fact, not a note for accounts to interpret later.
        </li>
        <li>
          <strong>Invoice what shipped.</strong> The GST invoice, and the e-invoice and e-way bill where they apply,
          follow the dispatched quantity. Billing the original order quantity creates a stock and tax mismatch in
          the same step.
        </li>
        <li>
          <strong>Leave the balance open on the same sales order.</strong> The dealer, sales and the warehouse
          should see ordered, shipped and pending on one document.
        </li>
        <li>
          <strong>Fill the backorder from a receipt, a transfer or a purchase.</strong> When stock arrives, allocate
          it to waiting orders by a rule you have already agreed: oldest promise first, or a named priority dealer.
        </li>
        <li>
          <strong>Dispatch and invoice the balance as a second shipment of the same order.</strong> The second
          invoice refers to the remaining quantity. The order then closes.
        </li>
      </ol>
      <p>
        Substitutions need the same care. If you send a nearby SKU, record the original line as closed by
        substitution and the new line as shipped. A silent swap is how inventory and GST invoices drift apart.
      </p>

      <h2>Allocation rules when stock is short</h2>
      <p>
        Backorder management is also an allocation problem. When 28 cartons arrive and three dealers are waiting,
        someone has to decide who gets them. Write the rule down before the shortage, not during the argument:
      </p>
      <ul>
        <li>Oldest confirmed order first, unless a documented priority exists.</li>
        <li>Do not fill a new order from stock already reserved for a pending balance.</li>
        <li>Hold allocation if the dealer is over credit limit or past agreed credit days, unless finance releases it.</li>
        <li>Prefer a transfer from another godown when that location has free stock and the freight still makes sense.</li>
        <li>If you cannot fill by the promised date, tell the dealer and record a revised date or a cancellation.</li>
      </ul>
      <p>
        Credit and backorders belong together. A dealer who is overdue should not receive the balance shipment
        simply because the first shipment already went. The credit conversation is covered in more detail for
        wholesale teams on the distributor ERP page, and the order-to-cash software page shows how credit, stock
        and invoicing sit on one record.
      </p>

      <h2>Documents that must follow a partial shipment</h2>
      <ul>
        <li>Sales order with ordered, shipped and pending quantities per line.</li>
        <li>Pick record for each shipment.</li>
        <li>Dispatch note or LR for each truck.</li>
        <li>GST invoice for the quantity on that shipment.</li>
        <li>E-way bill for that shipment, where it applies.</li>
        <li>Updated pending list for sales and the dealer.</li>
        <li>Receivable for each invoice, not a single guessed outstanding for the original order.</li>
      </ul>
      <p>
        If you currently check picked, dispatched and invoiced quantities in a spreadsheet, the free{" "}
        <Link href="/templates">dispatch vs GST invoice checklist</Link> is a useful first control. The lasting
        fix is to raise the invoice from the posted dispatch, so the checklist is confirming a record rather than
        rebuilding one.
      </p>

      <h2>What to ask software to show in a demo</h2>
      <p>
        Bring one real order that you could only fill in part. Ask the vendor to run it while you watch:
      </p>
      <ul>
        <li>Can the order stay open after the first dispatch?</li>
        <li>Does the invoice quantity match the first shipment?</li>
        <li>Is the pending quantity visible to sales without opening a chat?</li>
        <li>Can incoming stock be allocated to that pending line?</li>
        <li>Does the second shipment create a second invoice against the same order?</li>
        <li>Can you see aged backorders by dealer and by SKU?</li>
      </ul>
      <p>
        <Link href="/">Zoveto</Link> is a standalone Company Operating System for Indian manufacturers,
        distributors and traders. Sales orders, stock reservation, warehouse dispatch, GST invoicing and
        receivables post to one record, so a partial shipment does not become a second, disconnected order. For
        the wider distributor operating model, read{" "}
        <Link href="/erp-software-distributors-india">ERP software for distributors in India</Link>.
      </p>

      <h2>A weekly pending-order review</h2>
      <p>Once a week, sales and the warehouse should sit with one list:</p>
      <ol>
        <li>Every sales order with a pending quantity, oldest promise first.</li>
        <li>The reason it is pending: no stock, waiting on transfer, waiting on purchase, credit hold, or dealer asked to wait.</li>
        <li>The next action and the owner.</li>
        <li>Any pending line older than the credit or service promise you give dealers.</li>
        <li>Cancellations and substitutions agreed that week, with the dealer informed.</li>
      </ol>
      <p>
        This review is short when the pending quantity is already on the order. It becomes a reconstruction
        exercise when the remainder lives in personal chats.
      </p>

      <h2>Who this is for</h2>
      <ul>
        <li>MSME distributors and stockists who often ship part of an order</li>
        <li>Teams whose pending quantities currently live in Excel or WhatsApp</li>
        <li>Businesses where the invoice is typed from the order rather than from the dispatch</li>
        <li>Owners who want open orders, backorders and receivables from one record</li>
      </ul>

      <hr className="blog-rule" />

      <h2>How to start</h2>
      <p>
        Take last week&apos;s short-shipped orders and write ordered, shipped and pending for each line. Then{" "}
        <Link href="/contact#demo">book a founder-led walkthrough</Link> of about 20 minutes and bring one of
        those orders. Qualified teams get a 14-day free trial on the plan they choose.
      </p>
      <p>
        Related: <Link href="/order-to-cash-software-india">order to cash software for distributors</Link>,{" "}
        <Link href="/erp-software-distributors-india">ERP software for distributors in India</Link>,{" "}
        <Link href="/blog/order-to-cash-software-for-msme-distributors">order to cash process guide</Link> and{" "}
        <Link href="/warehouse-management-system-india">warehouse management system for India</Link>.
      </p>

      <h2>Frequently asked questions</h2>
      <div className="blog-faq">
        <details className="blog-faq__item">
          <summary className="blog-faq__question">What is partial dispatch in distribution?</summary>
          <p className="blog-faq__answer">
            Partial dispatch is shipping part of a confirmed sales order because full stock is not available, or
            because the dealer asked for a split delivery. The unshipped quantity stays pending on the same order.
          </p>
        </details>
        <details className="blog-faq__item">
          <summary className="blog-faq__question">What is a backorder for an Indian distributor?</summary>
          <p className="blog-faq__answer">
            A backorder is the accepted quantity you still owe after a partial shipment. It should stay on the
            original sales order until it is filled, cancelled or substituted with the dealer&apos;s agreement.
          </p>
        </details>
        <details className="blog-faq__item">
          <summary className="blog-faq__question">Should the GST invoice follow the order or the dispatch?</summary>
          <p className="blog-faq__answer">
            The invoice should follow what shipped on that dispatch. Billing the original order quantity when the
            godown sent less creates a stock mismatch and a tax document that does not match the goods.
          </p>
        </details>
        <details className="blog-faq__item">
          <summary className="blog-faq__question">
            How do we track pending sales orders without Excel or WhatsApp?
          </summary>
          <p className="blog-faq__answer">
            Keep ordered, dispatched and pending quantities on the sales order, update status at each shipment,
            allocate incoming stock to waiting lines, and review aged backorders on a weekly list owned by sales
            and the warehouse.
          </p>
        </details>
        <details className="blog-faq__item">
          <summary className="blog-faq__question">How do we try this on our own orders?</summary>
          <p className="blog-faq__answer">
            Book a founder-led walkthrough of about 20 minutes and bring one order you could only fill in part.
            Qualified teams get a 14-day free trial on the plan they choose.
          </p>
        </details>
      </div>
    </article>
  );
}
