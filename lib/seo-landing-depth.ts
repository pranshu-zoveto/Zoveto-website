/**
 * Depth content for SEO landing pages (Dec 2026 SEO pass).
 *
 * Each landing gets: a keyword-targeted title/description/H1, extra sections that walk through the
 * real workflow inside Zoveto, extra FAQs, and related links so no landing page is an orphan.
 * Facts are limited to what the product pages already state (lib/modules.ts, module data, G2 profile).
 * No customer names, statistics, prices or "generally available" claims.
 */
import type { SeoLandingFaq, SeoLandingSection } from "@/lib/seo-landings";

export type SeoLandingDepth = {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  eyebrow: string;
  sections: SeoLandingSection[];
  faqs: SeoLandingFaq[];
  related: { href: string; label: string }[];
};

const COMMON_FAQ_TRIAL: SeoLandingFaq = {
  q: "How do we start with Zoveto?",
  a: "Book a founder-led walkthrough (about 20 minutes) with one real workflow from your business. Qualified teams get a 14-day free trial on the plan they choose, with onboarding scoped to their sites and data.",
};

export const SEO_LANDING_DEPTH: Record<string, SeoLandingDepth> = {
  "/erp-software-distributors-india": {
    metaTitle: "Distribution ERP Software for Distributors in India | Zoveto",
    metaDescription:
      "Distribution ERP for Indian distributors and stockists: orders, multi-godown stock, dispatch, GST billing and collections in one Company Operating System.",
    h1: "ERP for MSME distributors in India",
    eyebrow: "Standalone Company Operating System",
    sections: [
      {
        h2: "How an order moves through Zoveto",
        paragraphs: [
          "A distributor's day is a chain of small promises: a dealer asks for stock, sales confirms a rate, the godown picks, a truck leaves, an invoice goes out and someone has to collect. In Zoveto each step posts to the same operating record, so the next person sees what actually happened instead of asking on WhatsApp.",
        ],
        bullets: [
          "Enquiry or dealer order is captured in Sales & CRM, from WhatsApp, email, phone or a field visit.",
          "The sales order reserves stock at the right depot, so two salespeople cannot promise the same units.",
          "The warehouse picks and packs against that reservation, with barcode or QR scanning where you use it.",
          "Dispatch generates the GST invoice, e-invoice and e-way bill from what physically shipped.",
          "Receivables and overdue collections show up for finance and sales without a separate follow-up sheet.",
        ],
      },
      {
        h2: "Built for Indian distribution realities",
        paragraphs: [
          "Distribution in India runs on credit, multiple GSTINs, branch godowns and dealers who order on WhatsApp. Zoveto is designed around those realities: multi-site inventory with stock by location, lot and batch tracking with FIFO or FEFO for goods that expire, and GST documents generated from the movement rather than typed again by accounts.",
          "Owners can also ask Zovi, Zoveto's assistant on WhatsApp, for today's stock, open orders or overdue receivables, and every figure it returns comes from the posted records.",
        ],
      },
      {
        h2: "Who Zoveto is for, and who it isn't",
        paragraphs: [
          "Zoveto fits distributors, stockists and trading companies that have outgrown Tally plus Excel plus WhatsApp: several people touch each order, stock lives in more than one place, and month-end reconciliation takes days. If you run a single counter with a handful of SKUs and only need voucher accounting, a simpler billing tool will likely serve you better, and we will tell you that on the first call.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does Zoveto generate e-invoices and e-way bills?",
        a: "Yes, where a GSP is configured. GST invoices, e-invoices and e-way bills are part of the sales and dispatch flow, generated from the goods that actually shipped. Zoveto prepares the documents; it does not file returns on the GST portal for you.",
      },
      {
        q: "Can we track batches and expiry for FMCG or pharma distribution?",
        a: "Yes. Lot tracking with FIFO or FEFO picking is part of the warehouse and inventory module, so near-expiry stock moves first.",
      },
      COMMON_FAQ_TRIAL,
    ],
    related: [
      { href: "/industries/distribution", label: "Distribution industry workflows" },
      { href: "/inventory-management-software-india", label: "Inventory management software" },
      { href: "/gst-billing-software-india", label: "GST billing software" },
      { href: "/industries/spare-parts-trading", label: "Auto and spare parts trading" },
      { href: "/tally-alternative-india", label: "Tally alternative for traders" },
      { href: "/compare/tally-vs-zoveto", label: "Tally vs Zoveto" },
      { href: "/blog/erp-for-msme-distributors-india", label: "ERP for MSME distributors in India" },
      { href: "/blog/multi-godown-inventory-reconciliation-india", label: "Multi-godown stock reconciliation" },
      { href: "/blog/partial-dispatch-backorder-management-distributors-india", label: "Partial dispatch and backorders" },
      { href: "/blog/dealer-credit-limit-overdue-receivables-control-india", label: "Dealer credit limits and overdue control" },
    ],
  },

  "/inventory-management-software-india": {
    metaTitle: "Inventory Management Software India | Zoveto",
    metaDescription:
      "Inventory software for Indian traders and manufacturers: stock by godown, reserved vs available, batch and expiry, reorder points and GST-ready valuation.",
    h1: "Inventory management software for Indian traders and manufacturers",
    eyebrow: "Inventory management",
    sections: [],
    faqs: [],
    related: [
      { href: "/warehouse-management-system-india", label: "Warehouse management system" },
      { href: "/modules/inventory", label: "Inventory module details" },
      { href: "/blog/inventory-software-small-business-buyers-guide", label: "Inventory software buyer's guide" },
      { href: "/reorder-point-calculator", label: "Free reorder point calculator" },
      { href: "/modules/procurement", label: "Procurement and reorders" },
      { href: "/industries/manufacturing", label: "Inventory for manufacturers" },
      { href: "/migrate-from-tally", label: "Migrate from Tally" },
      { href: "/migrate-from-excel", label: "Move stock off Excel" },
      { href: "/operational-proof/inventory-chaos", label: "Fixing stock mismatch between godown and system" },
      { href: "/blog/multi-godown-inventory-reconciliation-india", label: "Multi-godown stock reconciliation" },
    ],
  },

  "/warehouse-management-system-india": {
    metaTitle: "Warehouse Management System (WMS) India | Zoveto",
    metaDescription:
      "WMS for Indian distributors and manufacturers: GRN and QC, bin put away, scan-backed picking, a cost and HSN dispatch check, cycle counts and transfers.",
    h1: "Warehouse management system for Indian distributors and manufacturers",
    eyebrow: "Warehouse management (WMS)",
    sections: [],
    faqs: [],
    related: [
      { href: "/modules/wms", label: "WMS module details" },
      { href: "/inventory-management-software-india", label: "Inventory management software" },
      { href: "/industries/warehousing", label: "Warehousing industry page" },
      { href: "/industries/distribution", label: "Zoveto for distributors" },
      { href: "/erp-software-distributors-india", label: "ERP for distributors" },
      { href: "/gst-billing-software-india", label: "GST billing with e-way bill" },
      { href: "/vision", label: "Zoveto Vision for warehouses (early access)" },
      { href: "/operational-proof/inventory-chaos", label: "Stock mismatch: causes and fixes" },
      { href: "/command-center", label: "Command Center for owners" },
      { href: "/blog/multi-godown-inventory-reconciliation-india", label: "Multi-godown stock reconciliation" },
      { href: "/blog/grn-qc-hold-batch-traceability-indian-manufacturers", label: "GRN, QC hold and batch traceability" },
    ],
  },

  "/gst-billing-software-india": {
    metaTitle: "GST Billing Software with Inventory | Zoveto",
    metaDescription:
      "GST billing tied to stock and dispatch: GST invoices, e-invoices, e-way bills, credit notes and GSTR-1/3B data from the same records. For Indian SMEs.",
    h1: "GST billing software connected to your inventory",
    eyebrow: "GST billing",
    sections: [
      {
        h2: "Billing that follows what shipped",
        paragraphs: [
          "Most GST billing tools start with a blank invoice. Zoveto starts with the order and the dispatch, so the invoice carries the right items, quantities, rates and tax without anyone retyping them, and stock and receivables update at the same moment.",
        ],
        bullets: [
          "GST invoices generated from sales orders and dispatches.",
          "E-invoice (IRN) and e-way bill generation inside the dispatch flow.",
          "Credit notes for returns linked to the original invoice.",
          "Double-entry postings to the ledger as each invoice is raised.",
          "GSTR-1 and GSTR-3B data prepared from posted transactions.",
        ],
      },
      {
        h2: "Who needs more than a billing app",
        paragraphs: [
          "If you raise a few invoices a day from a counter, a simple billing app is enough. If invoices depend on what the warehouse actually picked, on customer credit, on branch GSTINs or on returns, billing errors come from the gaps between tools. That is the problem Zoveto is built to remove.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does Zoveto prepare GSTR-1 and GSTR-3B?",
        a: "Zoveto prepares filing-ready GSTR-1 and GSTR-3B packs from posted invoices, purchases and credit notes, reconciles GSTR-2B against your books, and checks HSN totals against the tax total. You or your CA file on the portal.",
      },
      COMMON_FAQ_TRIAL,
    ],
    related: [
      { href: "/modules/finance", label: "Finance module" },
      { href: "/blog/gst-erp-software-india-2026", label: "GST ERP software guide" },
      { href: "/tally-alternative-india", label: "Tally alternative" },
      { href: "/erp-software-distributors-india", label: "ERP for distributors" },
      { href: "/inventory-management-software-india", label: "Inventory management" },
      { href: "/blog/gstr-1-e-invoice-e-way-bill-reconciliation-distributors-india", label: "GSTR-1, e-invoice and e-way bill reconciliation" },
    ],
  },

  "/tally-alternative-india": {
    // GSC Sep-Dec 2026: "tally alternative(s)", "software like tally", "softwares similar to tally",
    // "tally competitors", "alternative to tally accounting software" ~260 impr at pos 30-80.
    // Searchers want the list of options, so the page now answers that first.
    metaTitle: "Tally Alternatives in India (2026): Options Compared | Zoveto",
    metaDescription:
      "Software like Tally compared: Zoho Books, Busy, Marg, Vyapar, ERPNext, Odoo, SAP Business One and Zoveto. Which fits your business, and when to stay on Tally.",
    h1: "Tally alternatives for growing Indian businesses",
    eyebrow: "Tally alternatives",
    sections: [
      {
        h2: "Software like Tally: the main alternatives in India",
        paragraphs: [
          "There is no single best alternative to Tally. The right choice depends on what you are outgrowing: accounting alone, or the operations around it. These are the options Indian businesses most often compare:",
        ],
        bullets: [
          "Zoho Books: cloud accounting with GST returns, e-invoicing and bank feeds. A good fit if you mainly want Tally-style books in the cloud, or already use other Zoho apps.",
          "Busy: desktop accounting and inventory built for Indian traders and distributors. The closest to Tally in feel, so retraining is light.",
          "Marg ERP: billing and inventory widely used by pharma, FMCG and retail distributors, with strong batch and expiry handling.",
          "Vyapar: a mobile-first billing and stock app for small shops and single-owner businesses.",
          "ERPNext and Odoo: open-source ERPs that cover accounting, stock, CRM and manufacturing. Free to license, but most teams need a paid partner to set them up and maintain them.",
          "SAP Business One: a mid-market ERP for larger companies with an IT team and a longer implementation budget.",
          "Zoveto: one operating system for orders, inventory, warehouse, CRM, GST billing and finance, built for distributors, traders and manufacturers who run Tally plus Excel and WhatsApp today.",
        ],
      },
      {
        h2: "How to choose between them",
        paragraphs: [
          "Start from the problem, not the feature list. If only your books are painful, an accounting tool such as Zoho Books or Busy is usually enough. If the pain is everything before the books (stock that does not match, orders tracked in sheets, dispatches nobody can trace), you need a system where sales, warehouse and billing share one record.",
        ],
        bullets: [
          "Accounting only, one location: stay on Tally, or move to Zoho Books or Busy.",
          "Billing and stock for a small shop: Vyapar or Marg.",
          "In-house developers and time to customise: ERPNext or Odoo.",
          "Large company with an IT team: SAP Business One.",
          "Growing distributor, trader or manufacturer running Tally plus Excel: Zoveto.",
        ],
      },
      {
        h2: "What changes when you move operations off Tally",
        paragraphs: [
          "Tally records what accounts enters. In most growing businesses the real work happens before that: quotes, stock promises, picks, dispatches and follow-ups, tracked in Excel and WhatsApp and typed into Tally later. Zoveto moves those steps into one system so the books are a result of the operations, not a separate copy of them.",
        ],
        bullets: [
          "Sales orders, quotations and CRM follow-ups live in the same system as stock.",
          "Warehouse picks and dispatches post invoices and ledger entries automatically.",
          "Purchase requests, GRN and 3-way matching replace manual purchase vouchers.",
          "Owners see stock, orders, receivables and cash on one dashboard, or ask Zovi on WhatsApp.",
        ],
      },
      {
        h2: "Honest limits",
        paragraphs: [
          "Zoveto is not a like-for-like replacement for Tally if you only need voucher-based accounting for a CA. When a business moves, Zoveto runs as a standalone Company Operating System, including new billing and the books. Past years can stay in Tally as a read-only archive. We help you decide that during the walkthrough instead of after the purchase.",
        ],
      },
    ],
    faqs: [
      {
        q: "What software is similar to Tally?",
        a: "The closest to Tally in feel are Busy and Marg, which are also desktop-first and built for Indian GST. Zoho Books is the most common cloud accounting alternative. If you need operations as well as accounting, compare ERPs such as Zoveto, ERPNext or Odoo.",
      },
      {
        q: "Is there free software like Tally?",
        a: "ERPNext and Odoo Community are open source and free to license, but most businesses pay a partner to implement and support them. Zoveto has no free plan; qualified teams get a 14-day free trial.",
      },
      {
        q: "Which Tally alternative is best for inventory and warehouse?",
        a: "Choose a system where stock, warehouse tasks and invoices share one record, so dispatch posts the invoice and the ledger without re-typing. That is what Zoveto is built for; ERPNext and Odoo can do it with more setup.",
      },
      {
        q: "Will our CA be able to work with Zoveto data?",
        a: "Zoveto keeps double-entry books, P&L, GSTR-1/3B data and bank reconciliation, and data can be exported for your CA.",
      },
      COMMON_FAQ_TRIAL,
    ],
    related: [
      { href: "/compare/tally-vs-zoveto", label: "Tally vs Zoveto comparison" },
      { href: "/migrate-from-tally", label: "Migrate from Tally guide" },
      { href: "/blog/tally-vs-zoveto-cloud-erp-india", label: "Tally vs cloud ERP" },
      { href: "/gst-billing-software-india", label: "GST billing software" },
      { href: "/erp-software-distributors-india", label: "ERP for distributors and stockists" },
      { href: "/order-to-cash-software-india", label: "Order to cash software for distributors" },
      { href: "/blog/busy-marg-tally-to-unified-company-os-migration-india", label: "Moving off Tally, BUSY or Marg" },
    ],
  },

  "/migrate-from-tally": {
    metaTitle: "Migrate from Tally to ERP: Cutover Guide | Zoveto",
    metaDescription:
      "Move from Tally to an ERP without breaking GST or the books: what to export, cutover date, opening balances, open bills, invoice series and parallel run.",
    h1: "How to migrate from Tally to an ERP",
    eyebrow: "Migration guide",
    // Content lives in the base entry in lib/seo-landings.ts (Dec 2026 content rewrite).
    sections: [],
    faqs: [],
    related: [
      { href: "/tally-alternative-india", label: "Tally alternatives compared" },
      { href: "/compare/tally-vs-zoveto", label: "Tally vs Zoveto" },
      { href: "/modules/finance", label: "Finance, GST packs and Tally export" },
      { href: "/gst-billing-software-india", label: "GST billing software" },
      { href: "/inventory-management-software-india", label: "Inventory management" },
      { href: "/implementation", label: "Implementation path" },
      { href: "/migrate-from-excel", label: "Migrate from Excel" },
      { href: "/erp-software-distributors-india", label: "ERP for distributors and stockists" },
      { href: "/order-to-cash-software-india", label: "Order to cash software for distributors" },
      { href: "/blog/busy-marg-tally-to-unified-company-os-migration-india", label: "Moving off Tally, BUSY or Marg" },
    ],
  },

  "/migrate-from-excel": {
    metaTitle: "Move from Excel to ERP: A Practical Guide | Zoveto",
    metaDescription:
      "Replace Excel and WhatsApp operations with an ERP: clean masters, opening stock, roles and a staged rollout. A practical guide for Indian SMEs.",
    h1: "How to move your business from Excel to an ERP",
    eyebrow: "Migration guide",
    sections: [
      {
        h2: "Signs you have outgrown spreadsheets",
        paragraphs: [
          "Excel is a great calculator and a poor system of record. These are the usual signs a business has outgrown it:",
        ],
        bullets: [
          "Several versions of the stock sheet exist and nobody is sure which is right.",
          "Orders are confirmed on WhatsApp and typed into a sheet later, or not at all.",
          "Month-end takes days because sales, stock and accounts have to be reconciled by hand.",
          "Only one or two people understand the formulas, and the business stops when they are away.",
        ],
      },
      {
        h2: "What replaces the spreadsheet in Zoveto",
        paragraphs: [
          "Each sheet usually maps to one part of Zoveto: the stock sheet becomes inventory by location, the order tracker becomes sales orders and dispatch, the follow-up list becomes CRM tasks, and the receivables sheet becomes finance with overdue alerts. Role-based access and audit trails replace 'who changed this cell'.",
        ],
      },
    ],
    faqs: [COMMON_FAQ_TRIAL],
    related: [
      { href: "/erp-software-small-business-india", label: "ERP for small business" },
      { href: "/inventory-management-software-india", label: "Inventory management" },
      { href: "/operational-proof/excel-tally-unified", label: "Excel and Tally, unified" },
      { href: "/migrate-from-tally", label: "Migrate from Tally" },
      { href: "/blog/cost-of-disconnected-software-india-smb", label: "Cost of disconnected tools" },
    ],
  },

  "/migrate-from-zoho": {
    metaTitle: "Migrate from Zoho to One ERP | Zoveto Guide",
    metaDescription:
      "Moving from a Zoho app stack (CRM, Inventory, Books) to one operating system: map apps, fields, automations and reports, then cut over in phases.",
    h1: "Migrate from a Zoho app stack to one operating system",
    eyebrow: "Migration guide",
    sections: [
      {
        h2: "Map the seams first",
        paragraphs: [
          "Teams on Zoho often run CRM, Inventory and Books as separate apps joined by sync rules. Before moving, list where each record is created and where it is copied: leads, items, sales orders, invoices, payments. Every copy is a place data can drift, and those are the workflows that gain most from one record in Zoveto.",
        ],
      },
    ],
    faqs: [COMMON_FAQ_TRIAL],
    related: [
      { href: "/compare/zoho-vs-zoveto", label: "Zoho vs Zoveto" },
      { href: "/blog/zoho-one-vs-zoveto-architecture", label: "Zoho One vs Zoveto architecture" },
      { href: "/crm-software-india", label: "B2B CRM software" },
      { href: "/migrate-from-tally", label: "Migrate from Tally" },
    ],
  },

  "/crm-software-india": {
    metaTitle: "B2B CRM Software for Indian SMEs | Zoveto",
    metaDescription:
      "B2B CRM connected to stock and billing: leads from WhatsApp and email, pipeline, quotations, sales orders and collections in one system. For Indian SMEs.",
    h1: "B2B CRM software for Indian SMEs",
    eyebrow: "Sales & CRM",
    sections: [
      {
        h2: "From enquiry to payment in one flow",
        paragraphs: [
          "Zoveto's CRM is built for businesses that sell goods, not only services. A lead becomes a quotation with live stock and rates, the quotation becomes a sales order in one click, and the order flows to the warehouse, the invoice and the collection follow-up.",
        ],
        bullets: [
          "Lead capture from WhatsApp, email, SMS, the website and referrals.",
          "Pipeline with stages and follow-up reminders.",
          "Quotations converted to sales orders without retyping.",
          "Follow-ups by WhatsApp, email or SMS from the same record.",
          "Stalled-lead and overdue-collection alerts.",
        ],
      },
      {
        h2: "Why a standalone CRM falls short for traders and manufacturers",
        paragraphs: [
          "Generic CRMs track conversations well but cannot tell a salesperson whether the stock exists, whether the customer is over their credit limit, or whether last month's invoice is paid. Zoveto keeps those answers in the same screen, so sales promises match what operations can deliver.",
        ],
      },
    ],
    faqs: [COMMON_FAQ_TRIAL],
    related: [
      { href: "/modules/crm", label: "CRM module details" },
      { href: "/compare/freshsales-vs-zoveto", label: "Freshsales vs Zoveto" },
      { href: "/compare/zoho-vs-zoveto", label: "Zoho vs Zoveto" },
      { href: "/whatsapp", label: "Zovi on WhatsApp" },
      { href: "/erp-software-distributors-india", label: "ERP for distributors" },
    ],
  },

  "/hr-payroll-software-india": {
    metaTitle: "HR & Payroll Software for Factories in India | Zoveto",
    metaDescription:
      "Payroll from biometric attendance for Indian plants, warehouses and shops: shift rules, late marks, overtime, leave, PF, ESI and TDS, and payslips.",
    h1: "HR and payroll software for Indian factories, warehouses and shops",
    eyebrow: "HR & payroll",
    // Content lives in the base entry in lib/seo-landings.ts (Dec 2026 content rewrite).
    sections: [],
    faqs: [],
    related: [
      { href: "/product/biometric-attendance", label: "Biometric attendance with payroll" },
      { href: "/modules/hrms", label: "HRMS module details" },
      { href: "/pricing", label: "HRMS pricing" },
      { href: "/industries/manufacturing", label: "Manufacturing" },
      { href: "/warehouse-management-system-india", label: "Warehouse management system" },
      { href: "/company-operating-system-india", label: "Company operating system" },
    ],
  },

  "/erp-software-small-business-india": {
    metaTitle: "ERP Software for Small Business in India | Zoveto",
    metaDescription:
      "Affordable, modular ERP for Indian small businesses: inventory, sales, warehouse, GST billing, finance and HR. Start with one module, add more as you grow.",
    h1: "ERP software for small businesses in India",
    eyebrow: "ERP for SMEs",
    sections: [
      {
        h2: "Modular: start with what hurts most",
        paragraphs: [
          "Small businesses rarely need everything on day one. Zoveto is sold as modules (warehouse, ERP, CRM, HR and intelligence) that run on one shared record, so you can start with inventory or billing and add the rest without a second migration.",
        ],
      },
      {
        h2: "What a small business gets",
        paragraphs: [],
        bullets: [
          "Stock by location with reorder alerts.",
          "Sales orders, quotations and GST invoices, e-invoices and e-way bills.",
          "Purchase orders, GRN and supplier bills with 3-way matching.",
          "Double-entry books, P&L and GSTR-1/3B data.",
          "Role-based access, audit trails and data export.",
          "Owner dashboard, plus answers on WhatsApp through Zovi.",
        ],
      },
    ],
    faqs: [COMMON_FAQ_TRIAL],
    related: [
      { href: "/pricing", label: "Pricing" },
      { href: "/product", label: "Product overview" },
      { href: "/migrate-from-excel", label: "Move from Excel to ERP" },
      { href: "/tally-alternative-india", label: "Tally alternative" },
      { href: "/compare/vyapar-vs-zoveto", label: "Vyapar vs Zoveto" },
    ],
  },

  "/company-operating-system-india": {
    metaTitle: "Business Operating System for SMEs | Zoveto",
    metaDescription:
      "One operating system for sales, stock, warehouse, finance and HR: how a company OS differs from separate ERP, CRM and billing apps, for Indian SMEs.",
    h1: "A company operating system for Indian SMEs",
    eyebrow: "Company OS",
    sections: [
      {
        h2: "ERP, CRM and billing apps vs one operating record",
        paragraphs: [
          "Most SMEs end up with a billing app, a CRM, a stock sheet and WhatsApp groups, joined by people copying data between them. A company operating system replaces the copying: a sales order reserves stock, the warehouse picks against that reservation, and finance posts the invoice from the same movement.",
        ],
      },
    ],
    faqs: [COMMON_FAQ_TRIAL],
    related: [
      { href: "/blog/what-is-company-operating-system", label: "What is a company operating system?" },
      { href: "/system", label: "How the system fits together" },
      { href: "/product", label: "Product overview" },
      { href: "/erp-software-small-business-india", label: "ERP for small business" },
      { href: "/blog/busy-marg-tally-to-unified-company-os-migration-india", label: "Moving off Tally, BUSY or Marg" },
      { href: "/blog/grn-qc-hold-batch-traceability-indian-manufacturers", label: "GRN, QC hold and batch traceability" },
    ],
  },

  "/ai-business-automation-india": {
    metaTitle: "AI Business Automation for SMEs | Zoveto",
    metaDescription:
      "Automations and alerts on your real business records: low stock, stalled leads, overdue collections, daily owner to-dos and answers on WhatsApp.",
    h1: "AI business automation for SME operations",
    eyebrow: "AI & automation",
    sections: [
      {
        h2: "Automation that works from posted records",
        paragraphs: [
          "Zoveto's intelligence layer runs on the same records as the rest of the business, which is why its alerts can be trusted.",
        ],
        bullets: [
          "Low-stock and reorder alerts from live inventory.",
          "Stalled-lead reminders from the sales pipeline.",
          "Overdue-collection alerts from receivables.",
          "A daily ranked to-do list for owners on WhatsApp (the Daily Hustle List).",
          "Answers to questions like 'what is overdue this week?' from Zovi, with figures taken from posted data.",
        ],
      },
    ],
    faqs: [COMMON_FAQ_TRIAL],
    related: [
      { href: "/whatsapp", label: "Zovi on WhatsApp" },
      { href: "/command-center", label: "Command Center" },
      { href: "/modules/analytics", label: "Intelligence module" },
      { href: "/owner-dependency-score", label: "Owner dependency score" },
    ],
  },
};
