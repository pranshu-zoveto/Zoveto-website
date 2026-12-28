import type { PillarFaq } from "@/lib/pillar-pages";
import { ORDER_TO_CASH_COMMERCIAL_PATH } from "@/lib/pillar-pages";

export const ORDER_TO_CASH_META_TITLE = "Order to Cash Software for Distributors in India | Zoveto";
export const ORDER_TO_CASH_META_DESCRIPTION =
  "Order to cash software for Indian MSME distributors: capture orders, check credit, allocate godown stock, raise GST invoices and collect in one Company OS.";
export const ORDER_TO_CASH_H1 = "Order to cash software for Indian MSME distributors";
export const ORDER_TO_CASH_OG_ALT = "Zoveto order to cash software for Indian MSME distributors";

export const ORDER_TO_CASH_FAQS: readonly PillarFaq[] = [
  {
    q: "What is order to cash software?",
    a: "Order to cash software runs the steps from a customer's request to payment: quotation, sales order, credit check, stock allocation, picking, dispatch, invoice, receivable and collection. In Zoveto these steps post to one record.",
  },
  {
    q: "Is Zoveto a standalone system for order to cash?",
    a: "Yes. Zoveto is a standalone Company Operating System. CRM and orders, inventory, dispatch, GST invoicing, receivables and finance post to one record, replacing the split between Tally vouchers, Excel and WhatsApp.",
  },
  {
    q: "Can order to cash software check dealer credit limits before dispatch?",
    a: "Yes. Credit posture should be visible before goods leave, and Zoveto ties credit, ageing and collections to the same customer record sales works from.",
  },
  {
    q: "Does Zoveto reserve stock when an order is confirmed?",
    a: "Yes. A sales order can reserve inventory at the right location, and the warehouse can pick against that reservation, so the same units are not promised twice.",
  },
  {
    q: "Does the GST invoice use the dispatched quantity?",
    a: "Dispatch generates the GST invoice, and the e-invoice and e-way bill where a GSP is configured, from the goods that actually shipped. Zoveto prepares the documents; it does not file returns on the GST portal for you.",
  },
  {
    q: "How do we follow up overdue receivables?",
    a: "Receivables and overdue collections show up for finance and sales without a separate follow-up sheet. Zovi can draft payment reminders, which are sent only after the owner replies YES.",
  },
  {
    q: "How is this different from the order to cash process guide?",
    a: "The guide explains the process and gives a checklist. This page shows how Zoveto runs each step as software for distributors.",
  },
  {
    q: "How do we start?",
    a: "Book a founder-led walkthrough of about 20 minutes and bring one real order. Qualified teams get a 14-day trial on the plan they choose.",
  },
];

export const ORDER_TO_CASH_SOFTWARE = {
  description:
    "Zoveto is a standalone Company Operating System that runs order to cash for Indian MSME distributors: order capture, credit checks, stock reservation, multi-godown picking, GST invoicing, receivables and finance on one posted record.",
  audienceType: "Indian MSME distributors, stockists and traders",
  featureList: [
    "Order and quotation capture in Sales & CRM",
    "Credit limit and ageing visibility before dispatch",
    "Stock reservation at sales order",
    "Multi-godown picking with batch and FEFO support",
    "GST invoice, e-invoice and e-way bill where a GSP is configured",
    "Receivables and overdue collections tracking",
    "Payment reminders drafted by Zovi and sent after owner approval",
    "Double-entry postings and bank reconciliation",
  ],
} as const;

export const ORDER_TO_CASH_PATHNAME = ORDER_TO_CASH_COMMERCIAL_PATH;
