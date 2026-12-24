import type { SeoLanding } from "@/lib/seo-landings";
import { TRIAL_CTA_LABEL } from "@/lib/marketing-cta";

const DEMO_CTA = { href: "/contact#demo", label: "Book a 20-minute demo" } as const;
const TRIAL_CTA = { href: "/signup", label: TRIAL_CTA_LABEL } as const;

export const ICP_LANDINGS: SeoLanding[] = [
  {
    path: "/erp-for-msme-distributors-india",
    breadcrumbName: "ERP for MSME distributors",
    eyebrow: "MSME distributors",
    metaTitle: "ERP for MSME Distributors in India: Stock, Orders, GST",
    metaDescription:
      "ERP for MSME distributors in India: reserve stock at order, pick and dispatch across godowns, raise GST invoices and track receivables.",
    h1: "ERP for MSME distributors in India",
    directAnswer:
      "MSME distributors in India often keep books in Tally, stock in Excel and orders on WhatsApp.\nZoveto keeps the sales order, godown pick, dispatch and GST invoice on one posted record.",
    intro:
      "Most MSME distributors in India already have accounting software. The books sit in Tally, the stock sits in one or more Excel sheets, and the orders arrive on WhatsApp. That setup works while one person can hold the whole day in their head. It starts to slip when several people touch the same order, stock sits in more than one godown, and month-end reconciliation takes days. [Zoveto, the Company Operating System](/) is built for Indian manufacturers, distributors and traders who work this way. It keeps the sales order, the godown pick, the dispatch and the GST invoice on one posted record, so the next person sees what actually happened instead of asking on WhatsApp.",
    sections: [
      {
        h2: "Where Tally, Excel and WhatsApp start to break for a distributor",
        paragraphs: [
          "Tally is a strong accounting system, and many distributors should keep it as the place their books and CA live. The gap is usually not the ledger. It is everything that happens around an order before the voucher is entered:",
        ],
        bullets: [
          "The same stock gets promised twice. Two salespeople confirm the same units to two dealers because availability is checked by phone or from a sheet that was updated yesterday.",
          "Godowns disagree. One godown thinks it can ship while another has already committed the same stock. Transfers turn into emergency trips.",
          "The invoice does not match what shipped. A short pick or a substitution is settled on paper at the gate, and accounts types the invoice later from a different quantity.",
          "Receivables live in personal chats. Overdue amounts sit in a salesperson's WhatsApp thread instead of a list tied to the customer.",
          "Purchases are checked by hand. The supplier bill, the goods received and the purchase order are matched line by line at month end, if at all.",
        ],
      },
      {
        h2: "How Zoveto handles a distributor's order",
        paragraphs: [
          "A distributor's day is a chain of small promises: a dealer asks for stock, sales confirms a rate, the godown picks, goods leave, an invoice goes out and someone has to collect. In Zoveto each step posts to the same operating record.",
        ],
        ordered: true,
        bullets: [
          "Enquiry or dealer order. The order is captured in Sales and CRM, whether it came by WhatsApp, email, phone or a field visit. A quotation can move to a sales order without retyping.",
          "Stock reservation at order time. The sales order reserves stock at the right location, so two salespeople cannot promise the same units.",
          "Multi-godown picking and dispatch. The warehouse picks and packs against that reservation, with stock by location and barcode or QR scanning where you use it. Lot tracking with FIFO or FEFO is available for goods that expire or need batch control.",
          "GST invoice, e-invoice and e-way bill from the same movement. Dispatch generates the GST invoice, and the e-invoice and e-way bill where a GSP is configured, from the goods that actually shipped.",
          "Receivable tracking. Receivables and overdue collections show up for finance and sales without a separate follow-up sheet. Alerts can flag low stock, stalled leads and overdue collections.",
        ],
      },
      {
        h2: "Purchasing and stock coming in",
        paragraphs: [
          "On the buying side, Zoveto supports purchase requests from reorder points, supplier comparison and price tracking, and 3-way matching of the purchase order, the goods receipt note (GRN) and the supplier invoice. Purchase bills and debit notes stay tax-aligned with the rest of the record.",
        ],
      },
      {
        h2: "Multi-godown inventory and GST in one place",
        paragraphs: [
          "For distributors with more than one godown, branch or site, Zoveto keeps multi-site inventory with stock by location, so availability is read from posted movements rather than rebuilt from branch sheets. Finance follows the same operational events: double-entry postings, P&L, GSTR-1 and GSTR-3B, and bank reconciliation. The public site also describes role-based access for owner, finance, sales, warehouse and admin users, audit trails and data export.",
          "Owners can also ask Zovi, Zoveto's assistant on WhatsApp, for today's stock, open orders or overdue receivables, and every figure it returns comes from the posted records.",
        ],
      },
      {
        h2: "An honest comparison: Tally, Excel and Zoveto",
        paragraphs: [
          "If you run a single counter with a handful of SKUs and only need voucher accounting, a simpler billing tool will likely serve you better, and we will tell you that on the first call.",
        ],
        table: {
          headers: ["Question", "Tally with Excel and WhatsApp", "Zoveto"],
          rows: [
            [
              "Where do the books live?",
              "Tally is accounting-first, with a long local practice and CA familiarity.",
              "Finance is built to follow operational events such as receipts, shipments and invoices.",
            ],
            [
              "Can two salespeople promise the same stock?",
              "Depends on how carefully availability is checked by phone or in a sheet.",
              "The sales order reserves stock, so the same units are not promised twice.",
            ],
            [
              "How does the godown know what to pick?",
              "Often a printout, a message or a call.",
              "The warehouse picks and packs against the reservation.",
            ],
            [
              "Where does the invoice quantity come from?",
              "Often typed again by accounts.",
              "The GST invoice is generated from what shipped.",
            ],
            [
              "Is Zoveto a like-for-like Tally replacement?",
              "Not applicable",
              "No. Zoveto is not a like-for-like replacement of Tally for voucher-only accounting. It is aimed at inventory, warehouse execution, dealer follow-up and GST billing that follows what actually shipped.",
            ],
          ],
        },
      },
      {
        h2: "Who this page is for",
        paragraphs: [
          "This page is written for the smaller MSME distributor or stockist. For depot, beat and credit-limit detail, read [ERP software for distributors in India](/erp-software-distributors-india).",
        ],
        bullets: [
          "MSME distributors, stockists and wholesale traders in India",
          "Teams where several people touch each order",
          "Businesses holding stock in more than one godown, branch or site",
          "Businesses that invoice under GST and raise e-invoices or e-way bills",
          "Owners who want stock, orders and receivables from one record instead of several sheets",
        ],
      },
      {
        h2: "How to start",
        paragraphs: [
          "Book a founder-led walkthrough of about 20 minutes with one real workflow from your business. There is a fit check before rollout. Every plan starts with a 15-day free trial. [See pricing and the 15-day free trial](/pricing).",
        ],
      },
    ],
    faqs: [
      {
        q: "Is Zoveto an ERP for MSME distributors in India?",
        a: "Yes. Zoveto is a Company Operating System for Indian manufacturers, distributors and traders. For distributors it connects sales orders, stock reservation, warehouse picking and dispatch, GST invoicing and receivables on one posted record.",
      },
      {
        q: "Can we keep using Tally?",
        a: "Zoveto is not a like-for-like replacement of Tally for voucher-only accounting. It is aimed at the operational work that usually sits in Excel and WhatsApp beside Tally: inventory, warehouse execution, dealer follow-up and GST billing that follows what actually shipped. Discuss your current Tally setup on the walkthrough so the fit is clear before rollout.",
      },
      {
        q: "Does Zoveto handle stock across multiple godowns?",
        a: "Yes. Zoveto keeps multi-site inventory with stock by location, and a sales order reserves stock at the right location. Your godown and branch structure is mapped during onboarding.",
      },
      {
        q: "Does Zoveto generate e-invoices and e-way bills?",
        a: "Yes, where a GSP is configured. GST invoices, e-invoices and e-way bills are generated from the goods that actually shipped. Zoveto prepares the documents; it does not file returns on the GST portal for you.",
      },
      {
        q: "How do we try Zoveto?",
        a: "Zoveto is generally available. Book a founder-led walkthrough of about 20 minutes, or start the 15-day free trial.",
      },
    ],
    deepLink: { href: "/erp-software-distributors-india", label: "ERP software for distributors in India" },
    ctas: { primary: TRIAL_CTA, secondary: DEMO_CTA },
    related: [
      { href: "/", label: "Zoveto, the Company Operating System" },
      { href: "/pricing", label: "See pricing and the 15-day free trial" },
      { href: "/company-facts", label: "Company facts about Zoveto" },
      { href: "/erp-software-distributors-india", label: "ERP software for distributors in India" },
      { href: "/industries/distribution", label: "Distribution industry workflows" },
      { href: "/warehouse-management-system-india", label: "Warehouse management system for India" },
      { href: "/gst-billing-software-india", label: "GST billing software connected to inventory" },
      { href: "/compare/tally-vs-zoveto", label: "Tally vs Zoveto" },
      { href: "/order-to-cash-software-beside-tally", label: "Order to cash software beside Tally" },
      { href: "/blog/cost-of-disconnected-software-india-smb", label: "Cost of disconnected software for Indian SMBs" },
      { href: "/blog/spare-parts-inventory-management", label: "Spare parts inventory management" },
    ],
    extraJsonLd: [
      {
        "@type": "SoftwareApplication",
        "@id": "https://zoveto.com/erp-for-msme-distributors-india#software",
        name: "Zoveto",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        url: "https://zoveto.com/erp-for-msme-distributors-india",
        description:
          "Zoveto is a Company Operating System for Indian manufacturers, distributors and traders that connects sales, inventory, warehouse, finance and GST in one place.",
        publisher: { "@id": "https://zoveto.com/#organization" },
        areaServed: { "@type": "Country", name: "India" },
        audience: {
          "@type": "BusinessAudience",
          audienceType: "MSME distributors, stockists and wholesale traders in India",
        },
        featureList: [
          "Stock reservation at sales order time",
          "Multi-site inventory with stock by location",
          "Pick, pack and dispatch",
          "Lot tracking with FIFO or FEFO",
          "Barcode and QR scanning",
          "GST invoices, e-invoices and e-way bills",
          "3-way matching of purchase order, GRN and invoice",
          "Receivables and overdue collection tracking",
        ],
      },
    ],
  },
  {
    path: "/order-to-cash-software-beside-tally",
    breadcrumbName: "Order to cash beside Tally",
    eyebrow: "Order to cash",
    metaTitle: "Order to Cash Software Beside Tally for Indian SMBs",
    metaDescription:
      "Order to cash software beside Tally: quotation, stock reservation, godown dispatch, GST invoice and receivables on one record. 15-day free trial.",
    h1: "Order to cash software beside Tally",
    directAnswer:
      "Order to cash is the chain from a customer request to money in the bank.\nZoveto keeps quotation, stock reservation, dispatch, GST invoice and receivables on one posted record beside Tally.",
    intro:
      "Order to cash is the chain from a customer's request to money in the bank: quotation, sales order, stock allocation, picking, dispatch, invoice, receivable and collection. In many Indian distribution and trading businesses, TallyPrime holds the accounting end of that chain well. The steps in between often run on WhatsApp messages, Excel sheets and voucher entry in the evening. [Zoveto, the Company Operating System](/) is built for Indian manufacturers, distributors and traders who work this way. It keeps each order to cash step on one posted record, so sales, the godown and finance see the same order in the same state.",
    sections: [
      {
        h2: "Where TallyPrime shines",
        paragraphs: [
          "TallyPrime is accounting-first, with a long local practice and strong familiarity among accountants and CAs. For finance-led voucher work and compliance, it is often the centre of gravity, and many businesses keep it for exactly that reason. Zoveto is not positioned as a like-for-like replacement of Tally for voucher-only accounting. This page is about running order to cash beside Tally. For a full alternatives list, read [Tally alternatives for growing Indian businesses](/tally-alternative-india).",
        ],
      },
      {
        h2: "Where WhatsApp, Excel and evening voucher entry break order to cash",
        paragraphs: [
          "The problems usually show up between the order and the voucher:",
        ],
        bullets: [
          "Orders arrive in chat. A dealer sends a list or a photo of parts on WhatsApp. Someone retypes it into a sheet, and details get lost or misread.",
          "Availability is confirmed from memory. Sales promises a date before anyone checks reserved or committed stock.",
          "The godown works from a printout or a message. A short pick or substitution is agreed at the gate and written on paper.",
          "Accounts enters the voucher later. The invoice can carry a different quantity from what left the godown, and credit notes and returns become detective work.",
          "Collections depend on who remembers. Overdue amounts sit in a personal phone thread instead of a list tied to the customer.",
        ],
      },
      {
        h2: "How Zoveto runs order to cash",
        paragraphs: [
          "None of this means the team is careless. It is what happens when the operational steps of an order are recorded in separate places and reconciled afterwards.",
        ],
        ordered: true,
        bullets: [
          "Quotation. The enquiry or dealer order is captured in Sales and CRM, from WhatsApp, email, phone or a field visit, and a quotation is prepared.",
          "Sales order and stock reservation. When the quotation becomes a sales order, the order reserves stock at the right location, so two salespeople cannot promise the same units.",
          "Godown pick and dispatch. The warehouse picks and packs against that reservation, with barcode or QR scanning where you use it, and lot tracking with FIFO or FEFO where batches or expiry matter.",
          "GST invoice, e-invoice and e-way bill. Dispatch generates the GST invoice, and the e-invoice and e-way bill where a GSP is configured, from the goods that actually shipped.",
          "Receivable tracking. Receivables and overdue collections show up for finance and sales without a separate follow-up sheet. Alerts can flag overdue collections.",
          "Finance on the same record. Finance follows the operational events with double-entry postings, P&L, GSTR-1 and GSTR-3B, and bank reconciliation.",
        ],
      },
      {
        h2: "Tally, Excel and WhatsApp beside Zoveto",
        paragraphs: [
          "Talk to us about your current Tally setup during the walkthrough, so it is clear which steps Zoveto would take on and how your books stay in order.",
        ],
        table: {
          headers: ["Order to cash step", "Common pattern beside Tally", "With Zoveto"],
          rows: [
            ["Quotation and order", "WhatsApp message retyped into a sheet", "Captured in Sales and CRM, quotation moves to sales order"],
            ["Stock check", "Phone call or yesterday's sheet", "Sales order reserves stock at the right location"],
            ["Pick and dispatch", "Printout, message or call to the godown", "Warehouse picks and packs against the reservation"],
            ["GST invoice", "Voucher typed later by accounts", "Generated from what actually shipped"],
            [
              "Receivable and collection",
              "Personal chat thread or separate sheet",
              "Receivables and overdue collections tied to the customer",
            ],
          ],
        },
      },
      {
        h2: "Who this page is for",
        paragraphs: [
          "If you run a single counter with a handful of SKUs and only need voucher accounting, a simpler billing tool will likely serve you better, and we will tell you that on the first call.",
        ],
        bullets: [
          "Distributors, stockists and traders whose books are in Tally but whose orders move through WhatsApp and Excel",
          "Businesses where the invoice is entered after dispatch and sometimes differs from what shipped",
          "Teams that want one view of open orders, dispatches and overdue receivables",
        ],
      },
      {
        h2: "How to start",
        paragraphs: [
          "Book a founder-led walkthrough of about 20 minutes and bring one real order from your business. There is a fit check before rollout. Every plan starts with a 15-day free trial. [See pricing and the 15-day free trial](/pricing).",
        ],
      },
    ],
    faqs: [
      {
        q: "What is order to cash?",
        a: "Order to cash is the process from a customer's request to payment: quotation, sales order, stock allocation, picking, dispatch, invoice, receivable and collection.",
      },
      {
        q: "Does Zoveto replace Tally?",
        a: "Zoveto is not a like-for-like replacement of Tally for voucher-only accounting. It is aimed at inventory, warehouse execution, customer or dealer follow-up, and GST billing that follows what actually shipped.",
      },
      {
        q: "Does Zoveto reserve stock when an order is confirmed?",
        a: "Yes. A sales order can reserve inventory, and the warehouse can pick against that reservation, so the same units are not promised twice.",
      },
      {
        q: "Does the GST invoice use the dispatched quantity?",
        a: "Dispatch generates the GST invoice, and the e-invoice and e-way bill where a GSP is configured, from the goods that actually shipped. Zoveto prepares the documents; it does not file returns on the GST portal for you.",
      },
      {
        q: "How do we see overdue receivables?",
        a: "Receivables and overdue collections show up for finance and sales without a separate follow-up sheet, and alerts can flag overdue collections.",
      },
    ],
    deepLink: { href: "/compare/tally-vs-zoveto", label: "Tally vs Zoveto" },
    ctas: { primary: TRIAL_CTA, secondary: DEMO_CTA },
    related: [
      { href: "/", label: "Zoveto, the Company Operating System" },
      { href: "/pricing", label: "See pricing and the 15-day free trial" },
      { href: "/company-facts", label: "Company facts about Zoveto" },
      { href: "/compare/tally-vs-zoveto", label: "Tally vs Zoveto" },
      { href: "/tally-alternative-india", label: "Tally alternatives for growing Indian businesses" },
      { href: "/migrate-from-tally", label: "How to migrate from Tally to an ERP" },
      { href: "/erp-software-distributors-india", label: "ERP software for distributors in India" },
      { href: "/erp-for-msme-distributors-india", label: "ERP for MSME distributors in India" },
      { href: "/gst-billing-software-india", label: "GST billing software connected to inventory" },
      { href: "/blog/tally-vs-zoveto-cloud-erp-india", label: "Tally vs Zoveto for cloud ERP in India" },
    ],
    extraJsonLd: [
      {
        "@type": "WebPage",
        "@id": "https://zoveto.com/order-to-cash-software-beside-tally#webpage",
        url: "https://zoveto.com/order-to-cash-software-beside-tally",
        name: "Order to Cash Software Beside Tally for Indian SMBs",
        description:
          "Order to cash software beside Tally: quotation, stock reservation, godown dispatch, GST invoice and receivables on one record. 15-day free trial.",
        inLanguage: "en-IN",
        isPartOf: { "@type": "WebSite", name: "Zoveto", url: "https://zoveto.com/" },
        about: { "@id": "https://zoveto.com/#organization" },
        publisher: { "@id": "https://zoveto.com/#organization" },
      },
    ],
  },
];
