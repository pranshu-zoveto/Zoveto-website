import type { PillarFaq } from "@/lib/pillar-pages";
import { ERP_DISTRIBUTORS_PATH } from "@/lib/pillar-pages";

export const ERP_DISTRIBUTORS_META_TITLE = "Distribution ERP Software for Distributors in India | Zoveto";
export const ERP_DISTRIBUTORS_META_DESCRIPTION =
  "Distribution ERP for Indian distributors and stockists: orders, multi-godown stock, dispatch, GST billing and collections in one Company Operating System.";
export const ERP_DISTRIBUTORS_H1 = "ERP for MSME distributors in India";
export const ERP_DISTRIBUTORS_OG_ALT = "Zoveto Company Operating System for MSME distributors in India";

export const ERP_DISTRIBUTORS_FAQS: readonly PillarFaq[] = [
  {
    q: "What is the best ERP for MSME distributors in India?",
    a: "The right ERP keeps orders, credit checks, multi-godown stock, dispatch, GST billing, collections and accounting on one record. Zoveto is a standalone Company Operating System built for Indian distributors, stockists and traders that have outgrown Tally, Excel and WhatsApp.",
  },
  {
    q: "Can Zoveto replace Tally for a distributor?",
    a: "Yes. Zoveto runs operations and keeps double-entry books, with P&L, balance sheet and cash flow from the ledger, GSTR-1 and GSTR-3B packs and bank reconciliation. Masters, opening balances, open bills and opening stock move across on one cutover date, and past years stay available as a read-only archive.",
  },
  {
    q: "Can Zoveto support multiple depots or godowns?",
    a: "Yes. Zoveto keeps stock by location, reserves stock at the right depot when a sales order is confirmed, and lets the warehouse pick against that reservation. Your branch structure is mapped during discovery.",
  },
  {
    q: "Can credit limits control order release?",
    a: "Yes. Credit posture should be visible before goods leave, not only after finance reviews ageing reports. Zoveto ties credit and collections to the same customer record sales works from.",
  },
  {
    q: "Does Zoveto generate GST e-invoices and e-way bills?",
    a: "Yes, where a GSP is configured. GST invoices, e-invoices and e-way bills are generated from the goods that actually shipped. Zoveto prepares the documents; it does not file returns on the GST portal for you.",
  },
  {
    q: "Can we track batches and expiry for FMCG or pharma distribution?",
    a: "Yes. Lot tracking with FIFO or FEFO picking is part of the warehouse and inventory module, so near-expiry stock moves first.",
  },
  {
    q: "How long does it take to move from Tally and Excel?",
    a: "Timing depends on godown count, data quality and scope, so it is agreed in the fit check. The migration guide covers exporting masters and balances, choosing a month-start or 1 April cutover date, and recreating GST settings before the first invoice.",
  },
  {
    q: "How do we start with Zoveto?",
    a: "Book a founder-led walkthrough of about 20 minutes with one real workflow from your business. Qualified teams get a 14-day trial on the plan they choose, with onboarding scoped to their sites and data.",
  },
];

export const ERP_DISTRIBUTORS_SOFTWARE = {
  description:
    "Zoveto is a standalone Company Operating System for Indian MSME distributors, stockists and traders, unifying orders, multi-godown inventory, warehouse execution, procurement, GST billing, CRM and finance on one posted record.",
  audienceType: "Indian MSME distributors, stockists, wholesalers and traders",
  featureList: [
    "Order-to-cash on one record",
    "Multi-godown inventory and warehouse management",
    "Stock reservation at sales order",
    "Procurement and reorder",
    "GST invoices, e-invoice and e-way bill where a GSP is configured",
    "Dealer receivables and collections tracking",
    "Field sales and CRM",
    "Built-in AI assistant (Zovi) with owner approval",
  ],
} as const;

export const ERP_DISTRIBUTORS_PATHNAME = ERP_DISTRIBUTORS_PATH;
