/**
 * Free Excel templates hosted as static downloads on /templates.
 * File names match the verified workbooks. Do not rename without updating public/templates.
 */

export type ExcelTemplate = {
  slug: string;
  title: string;
  summary: string;
  solves: string;
  insides: readonly string[];
  downloadLabel: string;
  fileName: string;
  href: string;
};

export const EXCEL_TEMPLATES_PATH = "/templates" as const;

export const EXCEL_TEMPLATES: readonly ExcelTemplate[] = [
  {
    slug: "books-vs-godown-stock-reconciliation",
    title: "Books vs Godown Stock Reconciliation Sheet",
    summary:
      "Compare books closing stock with the physical godown count, then record the quantity and rupee difference.",
    solves:
      "Your books closing stock and the stock actually sitting in the godown can drift apart. Goods may be received but the GRN is not posted, dispatches may go out before the entry is made, items may be damaged, or the unit in the books may not match the unit counted on the shelf. If the books currently sit in Tally, export that closing quantity and compare it with the count. This sheet puts both numbers side by side, shows the difference in quantity and in rupees, and records why it happened and who will fix it.",
    insides: [
      "Instructions sheet with a step by step count and reconciliation process",
      "Stock Reconciliation sheet with SKU Code, Item Name, Godown / Location, Unit, Books Closing Qty, Physical Godown Qty, Variance Qty, Unit Cost, Variance Value, Root Cause Category, Action Owner and Status",
      "Root Cause dropdown: Pending GRN, Unposted Dispatch, Damage/Shortage, Batch/Unit Mismatch, Ok",
      "Summary Dashboard with line counts, shortage and excess value, and a breakdown by root cause and status",
      "5 sample rows marked [Example Data] that you can replace with your own items",
    ],
    downloadLabel: "Download Stock Reconciliation Template",
    fileName: "books_vs_godown_stock_reconciliation_zoveto.xlsx",
    href: "/templates/books_vs_godown_stock_reconciliation_zoveto.xlsx",
  },
  {
    slug: "dealer-credit-outstanding-followup-tracker",
    title: "Dealer Credit Outstanding and Follow-Up Tracker",
    summary:
      "Keep open dealer invoices in one place, calculate due dates and overdue days, and group balances into aging buckets.",
    solves:
      "Dealer payments are often tracked across a ledger, a notebook and WhatsApp reminders. This tracker keeps every open invoice in one place, works out the due date from the agreed credit days, shows how many days each invoice is overdue, and groups balances into aging buckets so you know who to follow up with first.",
    insides: [
      "Instructions sheet",
      "Dealer Ledger & Aging sheet with Dealer / Party Name, City, Credit Limit, Credit Days, Invoice No., Invoice Date, Due Date, Invoice Amount, Amount Received, Balance Due, Days Overdue, Aging Bucket, Last WhatsApp/Call Date, Next Follow-Up Date and Status",
      "Aging buckets calculated automatically: Not Due, 0-30, 31-60, 61-90, 90+, and Paid",
      "A Report As-Of Date so the aging stays fixed to the day you choose",
      "Follow-Up Summary sheet with totals by aging bucket and by status, plus follow-ups that are due",
      "5 sample rows marked [Example Data]",
    ],
    downloadLabel: "Download Dealer Outstanding Tracker",
    fileName: "dealer_credit_outstanding_followup_tracker_zoveto.xlsx",
    href: "/templates/dealer_credit_outstanding_followup_tracker_zoveto.xlsx",
  },
  {
    slug: "dispatch-vs-gst-invoice-checklist",
    title: "Dispatch vs GST Invoice Checklist",
    summary:
      "Match picked, dispatched and invoiced quantities, then track the GST invoice, e-Way Bill, LR and proof of delivery.",
    solves:
      "When picking, dispatch and billing happen at different times or by different people, the quantity that left the godown may not match the quantity on the GST invoice. This checklist compares picked, dispatched and invoiced quantities for each order, flags mismatches, and tracks the e-Way Bill, LR and proof of delivery.",
    insides: [
      "Instructions sheet",
      "Dispatch vs GST Register with Sales Order No., Order Date, Party Name, Picked Qty, Dispatched Qty, Invoiced Qty, Dispatch-Invoice Variance, GST Invoice No., e-Way Bill No., LR / Transporter Ref, Dispatch Date, POD Received and Billing Status",
      "Billing Status calculated automatically: Matched or Check Variance",
      "Mismatch Summary sheet with matched and mismatch counts, quantity totals, missing invoice or e-Way Bill numbers, and POD status",
      "5 sample rows marked [Example Data]",
    ],
    downloadLabel: "Download Dispatch Checklist",
    fileName: "dispatch_vs_gst_invoice_checklist_zoveto.xlsx",
    href: "/templates/dispatch_vs_gst_invoice_checklist_zoveto.xlsx",
  },
] as const;
