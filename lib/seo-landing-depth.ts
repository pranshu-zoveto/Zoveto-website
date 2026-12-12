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
  a: "Book a founder-led walkthrough (about 20 minutes) with one real workflow from your business. Qualified teams get a 15-day free trial on the plan they choose, with onboarding scoped to their sites and data.",
};

export const SEO_LANDING_DEPTH: Record<string, SeoLandingDepth> = {
  "/erp-software-distributors-india": {
    metaTitle: "ERP Software for Distributors in India | Zoveto",
    metaDescription:
      "Distributor ERP for Indian traders: depot stock, credit-checked orders, pick and dispatch, GST e-invoice and e-way bill, and collections in one system.",
    h1: "ERP software for distributors in India",
    eyebrow: "Distribution ERP",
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
    ],
  },

  "/inventory-management-software-india": {
    metaTitle: "Inventory Management Software India | Zoveto",
    metaDescription:
      "Inventory software for Indian SMEs: stock by location, batch and expiry, barcode scanning, reorder alerts and GST-ready billing in one system. Book a demo.",
    h1: "Inventory management software for Indian businesses",
    eyebrow: "Inventory management",
    sections: [
      {
        h2: "What inventory control looks like in Zoveto",
        paragraphs: [
          "Most stock problems are timing problems: goods arrive before the GRN is entered, a transfer is noted in a register, a return is promised but never booked. Zoveto posts each movement when it happens, so on-hand, reserved and available stock stay current across every location.",
        ],
        bullets: [
          "Stock by warehouse, branch and bin, with transfers and in-transit quantities.",
          "Purchase receipts (GRN) matched to the purchase order and supplier invoice (3-way match).",
          "Lot and batch tracking with FIFO or FEFO for goods with expiry.",
          "Barcode and QR scanning for receiving, picking and stock counts.",
          "Reorder points that raise purchase requests automatically, plus low-stock alerts.",
        ],
      },
      {
        h2: "Why inventory needs to sit with sales and finance",
        paragraphs: [
          "Stock software on its own tells you what is on the shelf. A growing business also needs to know what has already been promised to customers and what the books say it is worth. In Zoveto, sales orders reserve stock, dispatch reduces it, and each movement posts to finance, so inventory valuation and GST returns come from the same numbers the warehouse sees.",
        ],
      },
      {
        h2: "Where to start",
        paragraphs: [
          "Teams usually start with one warehouse or one product line, load clean item masters and opening stock, and run receiving, picking and dispatch in Zoveto for a few weeks. Once counts match, the remaining sites and the purchase flow follow.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can Zoveto handle multiple warehouses and branches?",
        a: "Yes. Multi-site inventory is built in, with stock by location, inter-branch transfers and in-transit visibility.",
      },
      {
        q: "Does it support barcode scanning on mobile?",
        a: "Yes. Barcode and QR scanning for receiving, picking and counts is mobile-ready.",
      },
      COMMON_FAQ_TRIAL,
    ],
    related: [
      { href: "/warehouse-management-system-india", label: "Warehouse management system" },
      { href: "/modules/inventory", label: "Inventory module details" },
      { href: "/erp-software-distributors-india", label: "ERP for distributors" },
      { href: "/industries/manufacturing", label: "Inventory for manufacturers" },
      { href: "/reorder-point-calculator", label: "Free reorder point calculator" },
      { href: "/migrate-from-excel", label: "Move stock off Excel" },
    ],
  },

  "/warehouse-management-system-india": {
    metaTitle: "Warehouse Management System (WMS) India | Zoveto",
    metaDescription:
      "WMS for Indian SMEs: bin-level stock, GRN and putaway, pick-pack-dispatch with barcode scanning, returns, and GST invoices from what shipped. Book a demo.",
    h1: "Warehouse management system for Indian SMEs",
    eyebrow: "Warehouse management (WMS)",
    sections: [
      {
        h2: "The warehouse flow inside Zoveto",
        paragraphs: [
          "Zoveto's WMS covers the physical path of goods end to end and keeps each step tied to the order and the invoice.",
        ],
        bullets: [
          "Receiving: GRN against the purchase order, with QC and putaway to bins.",
          "Storage: stock by location and bin, lot tracking, FIFO or FEFO rules.",
          "Picking: pick lists generated from reserved sales orders, confirmed by scan.",
          "Packing and dispatch: dispatch documents, then GST invoice, e-invoice and e-way bill from the shipped quantity.",
          "Returns: goods come back against the original dispatch with a reason, and stock reopens correctly.",
        ],
      },
      {
        h2: "Why a WMS connected to ERP matters",
        paragraphs: [
          "A standalone WMS keeps the shelf accurate but leaves sales and accounts working from exports. Because Zoveto's warehouse, inventory, sales and finance share one record, a pick updates available stock for sales immediately and a dispatch posts to the ledger without re-entry. That is what removes the daily argument between the godown and the office about what is really in stock.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is Zoveto WMS suitable for a small warehouse team?",
        a: "Yes. It is designed for SMEs, including teams of a few pickers, and scales to multiple warehouses as you add sites.",
      },
      COMMON_FAQ_TRIAL,
    ],
    related: [
      { href: "/modules/wms", label: "WMS module details" },
      { href: "/inventory-management-software-india", label: "Inventory management software" },
      { href: "/industries/warehousing", label: "Warehousing industry page" },
      { href: "/erp-software-distributors-india", label: "ERP for distributors" },
      { href: "/vision", label: "Zoveto Vision for warehouses" },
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
          "Zoveto is not a like-for-like replacement for Tally if you only need voucher-based accounting for a CA. Many businesses keep their history in Tally as an archive while operations and new billing run in Zoveto. We help you decide that during the walkthrough instead of after the purchase.",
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
        a: "ERPNext and Odoo Community are open source and free to license, but most businesses pay a partner to implement and support them. Zoveto has no free plan; qualified teams get a 15-day free trial.",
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
      { href: "/erp-software-distributors-india", label: "ERP for distributors" },
    ],
  },

  "/migrate-from-tally": {
    metaTitle: "How to Migrate from Tally to ERP | Zoveto Guide",
    metaDescription:
      "Step-by-step guide to moving from Tally to an ERP in India: masters, opening balances, stock, GST setup, parallel run and cutover. Plan it with Zoveto.",
    h1: "How to migrate from Tally to an ERP",
    eyebrow: "Migration guide",
    sections: [
      {
        h2: "A practical cutover sequence",
        paragraphs: ["This is the order most teams follow when they move from Tally to Zoveto:"],
        bullets: [
          "Week 1: export and clean masters (items, customers, vendors, units, tax rates, branches).",
          "Week 1–2: agree opening balances and opening stock by location with your CA.",
          "Week 2: configure GSTINs, invoice series, e-invoice and e-way bill settings.",
          "Week 2–3: run the first live workflow (often sales order to dispatch to invoice) in Zoveto while Tally stays the book of record.",
          "Week 3–4: compare outputs, sign off, and make Zoveto the system of record from a clean period start.",
        ],
      },
      {
        h2: "What to keep in Tally",
        paragraphs: [
          "Historical vouchers rarely need to move. Keeping past years in Tally as a read-only archive is common and keeps the cutover small. The timeline above depends on data quality and scope; it is a planning guide, not a promise.",
        ],
      },
    ],
    faqs: [COMMON_FAQ_TRIAL],
    related: [
      { href: "/tally-alternative-india", label: "Tally alternative" },
      { href: "/compare/tally-vs-zoveto", label: "Tally vs Zoveto" },
      { href: "/implementation", label: "Implementation path" },
      { href: "/migrate-from-excel", label: "Migrate from Excel" },
      { href: "/migrate-from-zoho", label: "Migrate from Zoho" },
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
    metaTitle: "HR & Payroll Software India (PF, ESI, TDS) | Zoveto",
    metaDescription:
      "HR and payroll for Indian SMEs: attendance, leave approvals, PF, ESI, PT and TDS calculation, and salary slips by email or WhatsApp. Part of Zoveto.",
    h1: "HR and payroll software for Indian SMEs",
    eyebrow: "HR & payroll",
    sections: [
      {
        h2: "What Zoveto's HR and payroll covers",
        paragraphs: [
          "Payroll in a growing business is usually a spreadsheet that one person rebuilds every month. Zoveto runs it from attendance and leave records instead.",
        ],
        bullets: [
          "Attendance from biometric devices or mobile check-in.",
          "Leave requests with approval workflows.",
          "Payroll with PF, ESI, PT and TDS calculated automatically.",
          "Salary slips delivered by email, SMS or WhatsApp.",
          "Payroll postings flowing into finance, so salary cost appears in the P&L without re-entry.",
        ],
      },
      {
        h2: "Why HR belongs with operations",
        paragraphs: [
          "For warehouse and factory teams, attendance, shifts and productivity are operational data. Keeping HR in the same system as the warehouse and finance means wages, overtime and headcount sit next to the work they pay for.",
        ],
      },
    ],
    faqs: [COMMON_FAQ_TRIAL],
    related: [
      { href: "/modules/hrms", label: "HRMS module details" },
      { href: "/erp-software-small-business-india", label: "ERP for small business" },
      { href: "/industries/manufacturing", label: "Manufacturing" },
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
