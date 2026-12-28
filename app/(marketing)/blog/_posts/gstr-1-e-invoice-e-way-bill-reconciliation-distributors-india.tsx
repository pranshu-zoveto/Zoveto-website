// /app/blog/_posts/gstr-1-e-invoice-e-way-bill-reconciliation-distributors-india.tsx

import React from "react";
import Link from "next/link";

const MATCH_POINTS = [
  [
    "Posted dispatch",
    "Quantity, item, batch if used, customer, date and location of goods that left",
  ],
  [
    "GST invoice",
    "Same customer, items, quantities, rates, HSN, tax and invoice number",
  ],
  [
    "E-invoice, where applicable",
    "IRN and QR generated for that invoice, not for a later retyped copy",
  ],
  [
    "E-way bill, where applicable",
    "Same invoice reference, consignee, items and quantity, with transporter details",
  ],
  [
    "Sales ledger",
    "The invoice posts to the customer and to output tax from the same document",
  ],
  [
    "GSTR-1 pack",
    "The period's outward supplies are built from those posted invoices and credit notes",
  ],
] as const;

const MISMATCHES = [
  [
    "Invoice quantity differs from dispatch",
    "Short pick settled at the gate; accounts billed the order quantity",
    "Stock, e-way bill and GSTR-1 all carry a quantity the godown did not ship",
  ],
  [
    "Invoice raised before dispatch",
    "Accounts bills in advance so the dealer has a document",
    "Goods may leave later, in part, or not at all; the e-way bill then follows a different event",
  ],
  [
    "E-invoice generated from a retyped invoice",
    "The IRN is created in a separate tool after someone copies the bill",
    "A typing difference in GSTIN, HSN or value appears only when GSTR-1 is prepared",
  ],
  [
    "E-way bill quantity differs from the invoice",
    "The transporter document is filled from the pick slip; the invoice was typed from the order",
    "The goods on the road and the tax document disagree",
  ],
  [
    "Credit note not linked to the original invoice",
    "A return is entered as a loose adjustment",
    "GSTR-1 and the customer ledger cannot show which supply was reversed",
  ],
  [
    "Cancelled dispatch still invoiced",
    "The truck did not leave, but the invoice remained",
    "Outward supply is reported for goods that never moved",
  ],
] as const;

export default function Gstr1EInvoiceEWayBillReconciliationDistributorsIndia() {
  return (
    <article className="blog-prose">
      <p className="blog-lead">
        <strong>
          GSTR-1, e-invoice and e-way bill reconciliation is the check that every outward supply in the return
          started as a posted dispatch, became one GST invoice, and carried matching e-invoice and e-way bill
          documents where those rules apply.
        </strong>{" "}
        Indian distributors get into trouble when the godown ships one quantity, accounts types another, the IRN
        is generated from the typed copy, and the e-way bill is filled from the pick slip. Month-end then becomes
        a three-way hunt across Excel, the GST portal and the transporter file.
      </p>
      <p>
        This guide is for distributors and traders who need GST billing software with inventory, so invoices,
        e-invoices and e-way bills follow what actually left the godown. The product view of that billing flow is
        on <Link href="/gst-billing-software-india">GST billing software connected to inventory</Link>. The wider
        order loop is on <Link href="/order-to-cash-software-india">order to cash software for distributors</Link>.
      </p>

      <hr className="blog-rule" />

      <h2>The chain from dispatch to GSTR-1</h2>
      <p>
        For a distributor, GST documents are downstream of warehouse work. The reliable chain is:
      </p>
      <ol>
        <li>Sales order released and stock reserved.</li>
        <li>Pick and posted dispatch of the quantity that left.</li>
        <li>GST invoice generated from that dispatch.</li>
        <li>E-invoice IRN generated for that invoice, where e-invoicing applies to your business.</li>
        <li>E-way bill generated for that movement, where the consignment requires it.</li>
        <li>Invoice posted to the customer ledger and to output tax.</li>
        <li>GSTR-1 pack prepared from the period&apos;s posted invoices and credit notes.</li>
      </ol>
      <p>
        Zoveto prepares GST invoices, e-invoices and e-way bills where a GSP is configured, and prepares filing-ready
        GSTR-1 and GSTR-3B packs from posted transactions. You or your CA file on the GST portal. The software does
        not file the return for you.
      </p>
      <div className="blog-table-wrapper">
        <table className="blog-table">
          <thead>
            <tr>
              <th>Record</th>
              <th>What must match</th>
            </tr>
          </thead>
          <tbody>
            {MATCH_POINTS.map(([record, match]) => (
              <tr key={record}>
                <td>{record}</td>
                <td>{match}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>Where invoice, IRN and e-way bill usually split</h2>
      <div className="blog-table-wrapper">
        <table className="blog-table">
          <thead>
            <tr>
              <th>Mismatch</th>
              <th>How it happens</th>
              <th>What breaks later</th>
            </tr>
          </thead>
          <tbody>
            {MISMATCHES.map(([mismatch, how, breaks]) => (
              <tr key={mismatch}>
                <td>{mismatch}</td>
                <td>{how}</td>
                <td>{breaks}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        Most of these splits start before tax. They start when dispatch and invoicing are separate jobs done by
        different people from different papers. Reconciliation at filing time can find the difference. It cannot
        put the cartons back on the truck.
      </p>

      <h2>A dispatch-to-invoice check you can run daily</h2>
      <p>At the end of each dispatch day, accounts and the warehouse should confirm:</p>
      <ul>
        <li>Every posted dispatch has a GST invoice, or a documented reason it does not yet.</li>
        <li>Invoice quantity equals dispatched quantity on every line.</li>
        <li>Customer GSTIN, place of supply, HSN and tax rate are the ones on the customer and item masters.</li>
        <li>Where e-invoicing applies, the IRN belongs to that invoice number and value.</li>
        <li>Where an e-way bill applies, it references that invoice and the same quantity.</li>
        <li>Cancelled or returned movements have a matching cancellation or credit note path.</li>
        <li>No invoice exists for a dispatch that was reversed before the goods left.</li>
      </ul>
      <p>
        If you still run this check in a spreadsheet, the free{" "}
        <Link href="/templates">dispatch vs GST invoice checklist</Link> records picked, dispatched and invoiced
        quantities, e-way bill, LR and proof of delivery. Use it as a control while the daily record is still split
        across tools.
      </p>

      <h2>GSTR-1 invoice mismatch: what to reconcile before filing</h2>
      <p>
        Before you or your CA file GSTR-1, reconcile the period pack to the books and to the dispatch record. A
        practical sequence:
      </p>
      <ol>
        <li>
          <strong>List posted GST invoices and credit notes for the period.</strong> This is the source of outward
          supplies. A portal download is a check, not the source.
        </li>
        <li>
          <strong>Match each invoice to a posted dispatch.</strong> Any invoice without a dispatch, or any dispatch
          without an invoice, is an exception.
        </li>
        <li>
          <strong>Match e-invoice IRNs to those invoices,</strong> where e-invoicing applies. A missing IRN, a
          cancelled IRN still sitting on a live invoice, or an IRN on a superseded copy all need a decision before
          filing.
        </li>
        <li>
          <strong>Match e-way bills to the same invoices</strong> for consignments that required them. Quantity and
          invoice reference are the first two fields to compare.
        </li>
        <li>
          <strong>Check credit notes against the original invoice and the return receipt.</strong> A credit note
          with no stock return, or a stock return with no credit note, will distort both inventory and GSTR-1.
        </li>
        <li>
          <strong>Compare taxable value and tax totals</strong> on the GSTR-1 pack with the sales ledger for the
          same period.
        </li>
        <li>
          <strong>Clear exceptions, then prepare the filing pack.</strong> Do not file first and repair the books
          afterwards.
        </li>
      </ol>
      <p>
        HSN summary and document series also belong in this pass. A missing invoice number, a duplicate number, or
        an HSN that does not match the item master will surface as a GSTR-1 problem even when quantities look
        right.
      </p>

      <h2>E-invoice and e-way bill from posted dispatch</h2>
      <p>
        E-invoicing and e-way bills are easier to keep clean when they are generated from the same posted invoice
        that came from dispatch. The risky pattern is a second typing: warehouse paper to accounts voucher, voucher
        to IRN tool, pick slip to e-way bill. Each copy is a chance to change a quantity, a GSTIN or a vehicle
        number.
      </p>
      <p>
        Where a GSP is configured, Zoveto generates the GST invoice from the goods that shipped, and the e-invoice
        and e-way bill from that same movement. Applicability of e-invoicing and e-way bills depends on current GST
        rules for your turnover, goods and route. Confirm the rules that apply to your business with your CA. The
        operating rule inside the company does not change: one posted dispatch, one invoice, matching transport
        documents.
      </p>
      <p>
        Partial dispatch needs extra care. If 28 of 40 cartons left today, the invoice and e-way bill are for 28.
        The remaining 12 stay pending on the sales order and will need their own dispatch, invoice and e-way bill
        when they ship. Billing 40 because that was the order is how GSTR-1 and the godown part company.
      </p>

      <h2>Credit notes, returns and cancelled movements</h2>
      <p>
        Returns are part of GSTR-1 reconciliation, not a side register. When goods come back:
      </p>
      <ul>
        <li>Receive them against the original dispatch, with quantity and reason.</li>
        <li>Raise a credit note linked to the original invoice.</li>
        <li>Update stock, the customer ledger and the GSTR-1 pack from that credit note.</li>
        <li>If an e-invoice or e-way bill must be cancelled or followed by a fresh document, do that against the same movement, following current GST procedure with your CA.</li>
      </ul>
      <p>
        A return that only updates the godown leaves the invoice and the return pack overstated. A credit note
        with no stock receipt leaves inventory understated. Both sides have to post.
      </p>

      <h2>What GST billing software with inventory should show</h2>
      <ul>
        <li>Invoice generated from posted dispatch, not from a blank billing screen as the default path.</li>
        <li>E-invoice and e-way bill from that invoice, where a GSP is configured and the documents apply.</li>
        <li>Credit notes linked to the original invoice and the return.</li>
        <li>A period list of invoices, IRNs, e-way bills and credit notes that can be matched without retyping.</li>
        <li>GSTR-1 and GSTR-3B packs prepared from posted transactions, for you or your CA to file.</li>
        <li>Stock and receivables updated from the same invoice event.</li>
      </ul>
      <p>
        <Link href="/">Zoveto</Link> is a standalone Company Operating System for Indian manufacturers,
        distributors and traders. Dispatch, GST invoicing, receivables and the books post to one record, so GSTR-1
        is prepared from the same invoices the warehouse and the customer already recognise.
      </p>

      <h2>Who this is for</h2>
      <ul>
        <li>Distributors and traders who raise GST invoices after goods leave the godown</li>
        <li>Teams that currently retype invoices, IRNs or e-way bills in separate tools</li>
        <li>Businesses whose GSTR-1 preparation starts with a spreadsheet reconstruction</li>
        <li>Owners who want dispatch, invoice, e-way bill and ledger to name the same quantity</li>
      </ul>

      <hr className="blog-rule" />

      <h2>How to start</h2>
      <p>
        Take one dispatch day, match every invoice to what shipped, and list every IRN or e-way bill that does not
        agree. Then <Link href="/contact#demo">book a founder-led walkthrough</Link> of about 20 minutes and bring
        that day&apos;s documents. Qualified teams get a 14-day free trial on the plan they choose.
      </p>
      <p>
        Related: <Link href="/gst-billing-software-india">GST billing software with e-invoice and e-way bill</Link>,{" "}
        <Link href="/order-to-cash-software-india">order to cash software for distributors</Link>,{" "}
        <Link href="/blog/gst-erp-software-india-2026">GST ERP software guide</Link> and{" "}
        <Link href="/templates">dispatch vs GST invoice checklist</Link>.
      </p>

      <h2>Frequently asked questions</h2>
      <div className="blog-faq">
        <details className="blog-faq__item">
          <summary className="blog-faq__question">
            What is GSTR-1 invoice mismatch for a distributor?
          </summary>
          <p className="blog-faq__answer">
            It is a difference between the outward supplies you will report and the invoices, credit notes,
            dispatches or e-invoice records behind them. Common causes are billing a quantity that did not ship,
            missing credit notes, and IRNs generated from a retyped copy.
          </p>
        </details>
        <details className="blog-faq__item">
          <summary className="blog-faq__question">
            Should the GST invoice be raised from the order or from dispatch?
          </summary>
          <p className="blog-faq__answer">
            From dispatch. The invoice, and the e-invoice and e-way bill where they apply, should carry the
            quantity that actually left. The sales order can stay open for any pending balance.
          </p>
        </details>
        <details className="blog-faq__item">
          <summary className="blog-faq__question">
            Does Zoveto file GSTR-1 on the GST portal?
          </summary>
          <p className="blog-faq__answer">
            No. Zoveto prepares filing-ready GSTR-1 and GSTR-3B packs from posted invoices, purchases and credit
            notes. You or your CA file on the portal.
          </p>
        </details>
        <details className="blog-faq__item">
          <summary className="blog-faq__question">
            When are e-invoice and e-way bill generated?
          </summary>
          <p className="blog-faq__answer">
            Where a GSP is configured, they are generated from the GST invoice that followed posted dispatch.
            Whether those documents apply to a given supply depends on current GST rules for your business.
          </p>
        </details>
        <details className="blog-faq__item">
          <summary className="blog-faq__question">How do we try this on our own dispatches?</summary>
          <p className="blog-faq__answer">
            Book a founder-led walkthrough of about 20 minutes and bring one dispatch day with the invoices and
            e-way bills. Qualified teams get a 14-day free trial on the plan they choose.
          </p>
        </details>
      </div>
    </article>
  );
}
