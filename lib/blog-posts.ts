// /lib/blog-posts.ts

export interface BlogPost {
  slug: string;
  title: string;
  /** Shorter title for search results (<60 chars incl. " | Zoveto Blog"). Falls back to title. */
  seoTitle?: string;
  subtitle: string;
  excerpt: string; // 1–2 sentence summary shown on the index card
  date: string; // ISO 8601 format: "2026-05-10"
  readingTime: string; // e.g. "8 min read"
  category: string; // e.g. "ERP Guide", "Industry", "Comparison"
  tags: string[]; // for future filtering
  coverImage?: string; // optional: path under /public or full https URL (e.g. Cloudinary)
  /** Intrinsic pixel size of coverImage (for next/image layout / LCP). */
  coverWidth?: number;
  coverHeight?: number;
  coverImageAlt?: string;
}

/** All published blog posts. Add new entries at the TOP of this array (newest first). */
export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "whatsapp-order-management-distributors",
    title: "WhatsApp Order Management for Distributors: From Chat Thread to Confirmed Order",
    seoTitle: "WhatsApp Order Management for Distributors in India",
    subtitle: "How distributors confirm, queue and track orders that arrive on WhatsApp.",
    excerpt:
      "Orders arrive on WhatsApp and get lost in the thread. A simple way for distributors to confirm, queue and track WhatsApp orders without losing the chat.",
    date: "2026-12-30",
    readingTime: "5 min read",
    category: "ERP Guide",
    tags: ["whatsapp order management india", "whatsapp business erp india", "order tracking whatsapp india", "distributor order management"],
  },
  {
    slug: "stock-management-on-hand-reserved-available",
    title: "Stock Management for Distributors: On Hand, Reserved and Available Stock Explained",
    seoTitle: "Stock Management Software India: On Hand vs Available",
    subtitle: "The difference between on-hand, reserved and available stock, and how to keep all three accurate.",
    excerpt:
      "On hand is not what you can sell. How distributors separate on-hand, reserved and available stock, and why the difference causes wrong promises.",
    date: "2026-12-30",
    readingTime: "4 min read",
    category: "Inventory",
    tags: ["stock management software india", "inventory management software india", "manage inventory small business india", "available stock vs on hand"],
  },
  {
    slug: "gst-billing-order-dispatch-invoice-record",
    title: "GST Billing for Distributors: Keeping Orders, Dispatch and Invoices on One Record",
    seoTitle: "GST Billing Software for MSME Distributors: Order to Invoice",
    subtitle: "How to keep orders, dispatch, GST invoices and payments on one record.",
    excerpt:
      "GST billing errors often start before the invoice. How distributors keep orders, dispatch and GST invoices, e-invoices and e-way bills on one record.",
    date: "2026-12-30",
    readingTime: "4 min read",
    category: "ERP Guide",
    tags: ["gst billing software msme", "gst invoicing software india", "eway bill software", "e-invoice irn software india"],
  },
  {
    slug: "distributor-software-india-buyers-checklist",
    title: "Distributor Software in India: A Practical Buyer's Checklist",
    seoTitle: "Distributor Software India: A Practical Buyer's Checklist",
    subtitle: "Questions to ask when choosing software for a distribution or trading business.",
    excerpt:
      "Choosing distributor software in India? A practical checklist covering orders, stock, dispatch, GST billing, collections, pricing and a 14-day trial.",
    date: "2026-12-30",
    readingTime: "3 min read",
    category: "ERP Guide",
    tags: ["distributor software india", "distribution erp india", "erp for distributors", "erp software india small business"],
  },
  {
    slug: "month-end-clean-records-for-your-ca",
    title: "Month-End for Distributors: How to Give Your CA Clean Records",
    seoTitle: "Month-End for Distributors: Clean Records for Your CA",
    subtitle: "A daily, weekly and monthly routine for giving your CA clean records.",
    excerpt:
      "Why month-end turns into days of matching files, where the mismatches start, and a simple routine distributors can use to hand their CA clean records.",
    date: "2026-12-30",
    readingTime: "3 min read",
    category: "ERP Guide",
    tags: ["month-end reconciliation for distributors", "dealer outstanding follow-up", "books vs godown stock", "ca month end"],
  },
  {
    slug: "multi-godown-inventory-reconciliation-india",
    title: "How to Fix Multi-Godown Stock Mismatch Between Books and Warehouse in India",
    seoTitle: "Multi-Godown Stock Reconciliation India",
    subtitle:
      "Count by location, name every variance, and keep transfers, GRNs and short picks on one posted record.",
    excerpt:
      "How Indian distributors fix books vs godown stock mismatch: location-wise counts, transfer checks, and multi-godown inventory on one record.",
    date: "2026-12-28",
    readingTime: "8 min read",
    category: "Inventory",
    tags: [
      "multi-godown inventory software India",
      "books vs godown stock mismatch",
      "physical stock reconciliation",
      "distributor warehouse stock",
    ],
    coverImage: "/blog/covers/multi-godown-inventory-reconciliation-india.jpg",
    coverWidth: 1600,
    coverHeight: 900,
    coverImageAlt:
      "A location-wise stock card comparing book quantity and godown count for the main godown and a branch, with a variance reason of unposted transfer",
  },
  {
    slug: "partial-dispatch-backorder-management-distributors-india",
    title: "Partial Dispatch and Backorder Management for Indian MSME Distributors",
    seoTitle: "Partial Dispatch and Backorder Guide",
    subtitle:
      "Keep ordered, shipped and pending quantities on the same sales order, and invoice only what left the godown.",
    excerpt:
      "Partial dispatch tracking for Indian distributors: pending sales order fulfilment, backorders, and GST invoices from what actually shipped.",
    date: "2026-12-28",
    readingTime: "8 min read",
    category: "ERP Guide",
    tags: [
      "partial dispatch tracking",
      "backorder management distributors India",
      "pending sales order fulfillment",
      "short shipment",
    ],
    coverImage: "/blog/covers/partial-dispatch-backorder-management-distributors-india.jpg",
    coverWidth: 1600,
    coverHeight: 900,
    coverImageAlt:
      "A sales order for 40 cartons showing 28 dispatched and 12 pending, beside a GST invoice raised for the 28 cartons that shipped",
  },
  {
    slug: "dealer-credit-limit-overdue-receivables-control-india",
    title: "Dealer Credit Limits and Overdue Receivables Control for Indian Wholesale Distributors",
    seoTitle: "Dealer Credit Limit and Overdue Control",
    subtitle:
      "Check limit, credit days and ageing before dispatch, and keep overdue follow-up on the same customer record.",
    excerpt:
      "Dealer credit limit software practice for Indian wholesale distributors: AR ageing, credit hold before dispatch, and overdue payment control.",
    date: "2026-12-28",
    readingTime: "8 min read",
    category: "ERP Guide",
    tags: [
      "dealer credit limit software India",
      "distributor overdue payment control",
      "AR aging",
      "credit hold",
    ],
    coverImage: "/blog/covers/dealer-credit-limit-overdue-receivables-control-india.jpg",
    coverWidth: 1600,
    coverHeight: 900,
    coverImageAlt:
      "A dealer credit card showing limit, outstanding, overdue amount and a hold on further dispatch, beside an ageing list of open invoices",
  },
  {
    slug: "gstr-1-e-invoice-e-way-bill-reconciliation-distributors-india",
    title: "GSTR-1, E-Invoice, and E-Way Bill Reconciliation From Dispatch to Ledger",
    seoTitle: "GSTR-1 E-Invoice E-Way Bill Reconciliation",
    subtitle:
      "Match posted dispatch, GST invoice, IRN, e-way bill and the GSTR-1 pack before you or your CA file.",
    excerpt:
      "GST billing with inventory for Indian distributors: reconcile GSTR-1, e-invoice and e-way bill from posted dispatch to the ledger.",
    date: "2026-12-28",
    readingTime: "8 min read",
    category: "ERP Guide",
    tags: [
      "GST billing software with inventory India",
      "GSTR-1 invoice mismatch",
      "e-invoice reconciliation",
      "e-way bill from dispatch",
    ],
    coverImage: "/blog/covers/gstr-1-e-invoice-e-way-bill-reconciliation-distributors-india.jpg",
    coverWidth: 1600,
    coverHeight: 900,
    coverImageAlt:
      "A dispatch-to-ledger checklist matching 28 cartons shipped to the GST invoice, IRN and e-way bill for the same quantity",
  },
  {
    slug: "busy-marg-tally-to-unified-company-os-migration-india",
    title: "Moving Off BUSY, Marg, or Tally + Excel to One Company Operating System",
    seoTitle: "Move Off Tally, BUSY or Marg to One OS",
    subtitle:
      "Replace desktop accounting plus Excel and WhatsApp with one posted record, and keep past years as a read-only archive.",
    excerpt:
      "How Indian MSMEs move from Tally, BUSY or Marg plus Excel and WhatsApp to one Company Operating System, with a clean cutover.",
    date: "2026-12-28",
    readingTime: "8 min read",
    category: "ERP Guide",
    tags: [
      "Tally alternative India",
      "BUSY alternative",
      "Marg alternative",
      "migrate from Tally",
      "company operating system",
    ],
    coverImage: "/blog/covers/busy-marg-tally-to-unified-company-os-migration-india.jpg",
    coverWidth: 1600,
    coverHeight: 900,
    coverImageAlt:
      "A cutover card showing masters, opening stock and open bills moving to one operating record, with past years marked as a read-only archive",
  },
  {
    slug: "grn-qc-hold-batch-traceability-indian-manufacturers",
    title: "GRN, QC Hold, and Batch Traceability for Indian MSME Manufacturers",
    seoTitle: "GRN QC Hold and Batch Traceability",
    subtitle:
      "Receive against the purchase order, hold untested lots, and follow each batch from raw material to finished goods.",
    excerpt:
      "GRN to QC hold workflow for Indian manufacturers: batch and lot traceability from raw material receipt to finished goods dispatch.",
    date: "2026-12-28",
    readingTime: "8 min read",
    category: "Industry",
    tags: [
      "GRN to QC hold workflow",
      "batch and lot traceability manufacturing India",
      "raw material to finished goods tracking",
      "manufacturing inventory",
    ],
    coverImage: "/blog/covers/grn-qc-hold-batch-traceability-indian-manufacturers.jpg",
    coverWidth: 1600,
    coverHeight: 900,
    coverImageAlt:
      "A GRN card for a raw material lot on QC hold, beside a finished batch that traces back to that lot and forward to dispatch",
  },
  {
    slug: "how-to-choose-erp-software-checklist",
    title: "How to Choose ERP Software: A 12-Point Selection Checklist",
    seoTitle: "How to Choose ERP Software: 12-Point Checklist",
    subtitle: "Choose an ERP by running your own order through every demo, then scoring vendors on stock, invoicing, industry fit, data and exit.",
    excerpt:
      "How to choose ERP software for an Indian trading, distribution or manufacturing business: 12 checks in order, a scripted demo, a scorecard and the red flags to watch for.",
    date: "2026-12-25",
    readingTime: "7 min read",
    category: "Guide",
    tags: ["how to choose erp software", "erp selection checklist", "erp vendor evaluation", "erp demo script", "erp for small business india"],
    coverImage: "/blog/covers/how-to-choose-erp-software-checklist.jpg",
    coverWidth: 1600,
    coverHeight: 900,
    coverImageAlt:
      "An ERP vendor scorecard with three vendors scored on stock reservation, invoice from dispatch and industry fit, beside a card with a scripted demo using one real order",
  },
  {
    slug: "order-to-cash-software-for-msme-distributors",
    title: "Order to cash process for Indian MSME distributors: a step-by-step guide and checklist",
    seoTitle: "Order to Cash Process Guide for Distributors",
    subtitle: "A stage-by-stage process guide and checklist for distributors: capture, credit, godown dispatch, GST invoice and collections.",
    excerpt:
      "Order to cash process guide and checklist for Indian MSME distributors: order capture, credit checks, godown dispatch, GST invoicing and collections.",
    date: "2026-12-25",
    readingTime: "8 min read",
    category: "ERP Guide",
    tags: ["order to cash process", "order to cash checklist", "distributor receivables", "company operating system", "gst invoicing"],
    coverImage: "/blog/covers/order-to-cash-software-for-msme-distributors.jpg",
    coverWidth: 1600,
    coverHeight: 900,
    coverImageAlt:
      "An order to cash chain from quotation to collection with six steps, five done and receivable open, on one operating record",
  },
  {
    slug: "erp-for-msme-distributors-india",
    title: "ERP for MSME Distributors in India: Stock, Orders, GST",
    seoTitle: "ERP for MSME Distributors in India",
    subtitle: "For distributors and stockists running on Tally, Excel and WhatsApp: reserve stock at order, dispatch across godowns, invoice what shipped.",
    excerpt:
      "ERP for MSME distributors in India: reserve stock at order, pick and dispatch across godowns, raise GST invoices from what shipped and track receivables.",
    date: "2026-12-25",
    readingTime: "6 min read",
    category: "Industry",
    tags: ["erp for msme distributors", "distributor erp india", "wholesale distribution erp", "multi godown inventory", "stockist software"],
    coverImage: "/blog/covers/erp-for-msme-distributors-india.jpg",
    coverWidth: 1600,
    coverHeight: 900,
    coverImageAlt:
      "A sales order for 120 boxes reserving stock across two godowns, beside a card showing the GST invoice raised for the 120 boxes dispatched",
  },
  {
    slug: "fmcg-distribution-software-schemes-beats-claims",
    title: "FMCG Distribution Software: Schemes, Beats and Claims",
    seoTitle: "FMCG Distribution Software: Schemes and Beats",
    subtitle: "How distributors connect beats, scheme rates and invoice lines so claims stop being a month-end reconstruction.",
    excerpt:
      "What FMCG distributors should check in distribution software: beat plans, orders checked against stock and credit, schemes applied at order time, van day close and claim-ready invoice lines.",
    date: "2026-12-22",
    readingTime: "5 min read",
    category: "Industry",
    tags: ["fmcg distribution software", "distributor management system", "scheme management", "beat planning", "van sales"],
    coverImage: "/blog/covers/fmcg-distribution-software-schemes-beats-claims.jpg",
    coverWidth: 1600,
    coverHeight: 900,
    coverImageAlt:
      "A scheme claim list for a 10+1 biscuit scheme with three invoices, outlets and free units, beside a card showing a Tuesday beat of 18 outlets with 11 visited",
  },
  {
    slug: "erp-implementation-checklist",
    title: "ERP Implementation Checklist (Free Download)",
    seoTitle: "ERP Implementation Checklist (Free PDF)",
    subtitle: "Six phases, in order: decide the scope, clean master data, set up, rehearse with a real day, go live, and run the first 30 days.",
    excerpt:
      "A practical ERP implementation checklist for small businesses, from scope and master data to rehearsal, cut-over and the first 30 days. Free printable PDF, no sign-up.",
    date: "2026-12-20",
    readingTime: "5 min read",
    category: "ERP Guide",
    tags: ["erp implementation checklist", "erp implementation steps", "erp go-live checklist", "erp data migration"],
    coverImage: "/blog/covers/erp-implementation-checklist.jpg",
    coverWidth: 1600,
    coverHeight: 900,
    coverImageAlt:
      "An ERP implementation checklist with six phases, four marked done and go-live next, beside a card showing a cut-over date of 1 April 2027",
  },
  {
    slug: "cosmetic-batch-records-what-to-capture",
    title: "Batch Records for Cosmetics: What to Capture for Every Batch",
    seoTitle: "Cosmetic Batch Records: What to Capture",
    subtitle: "The formula version, lots, checks, QC and packing details every batch record needs, and where records usually break.",
    excerpt:
      "What a cosmetics batch record should hold, from formula version and raw material lots to QC release and packing, plus a simple routine that keeps records complete.",
    date: "2026-12-19",
    readingTime: "5 min read",
    category: "Industry",
    tags: ["cosmetic batch tracking", "batch manufacturing record cosmetics", "batch traceability", "cosmetics manufacturing"],
    coverImage: "/blog/covers/cosmetic-batch-records-what-to-capture.jpg",
    coverWidth: 1600,
    coverHeight: 900,
    coverImageAlt:
      "A batch record for a 200 kg face cream showing the approved formula version, raw material lots issued, signed in-process checks and units packed, next to a batch label with manufacturing and expiry dates",
  },
  {
    slug: "spare-parts-inventory-management",
    title: "Spare Parts Inventory: Part Numbers, Supersessions and Bins",
    seoTitle: "Spare Parts Inventory Management: Part Numbers and Bins",
    subtitle: "How parts dealers keep thousands of look-alike part numbers under control: numbering, supersessions, bins, pick checks and reorder rules.",
    excerpt:
      "Spare parts inventory management for dealers: part number stocktaking, clean numbering, supersessions, bin locations and reorder rules that keep look-alike parts apart.",
    date: "2026-12-18",
    readingTime: "5 min read",
    category: "Inventory",
    tags: ["spare parts inventory management software", "auto parts inventory software", "parts interchange", "spare parts dealer software"],
    coverImage: "/blog/covers/spare-parts-inventory-management.jpg",
    coverWidth: 1600,
    coverHeight: 900,
    coverImageAlt:
      "A part search for 333/D7854A showing 42 in stock across two branches with bin locations, next to a bin label R04-S2-B11",
  },
  {
    slug: "run-business-from-whatsapp",
    title: "Running a Business from WhatsApp: What Owners Can Safely Do on Chat",
    seoTitle: "Running a Business from WhatsApp, Safely",
    subtitle: "Which tasks are safe to run on chat, which are not, and the safeguards that matter: verified numbers, roles and confirm-before-acting.",
    excerpt:
      "Which business tasks owners can safely run on WhatsApp, which they shouldn't, and the safeguards that matter: verified numbers, roles and confirm-before-acting.",
    date: "2026-12-16",
    readingTime: "5 min read",
    category: "AI Ops",
    tags: ["whatsapp business automation", "ai assistant for business", "erp on whatsapp", "zovi"],
    coverImage: "/blog/covers/run-business-from-whatsapp.jpg",
    coverWidth: 1600,
    coverHeight: 900,
    coverImageAlt:
      "A phone showing a chat with Zovi: an owner asks to have an order dispatched by 5 pm, Zovi shows the new task for confirmation, the owner replies YES and the task is assigned",
  },
  {
    slug: "production-planning-and-control-guide",
    title: "Production Planning and Control (PPC): A Practical Guide",
    seoTitle: "PPC Full Form: Production Planning and Control Steps",
    subtitle: "The steps, the documents, where PPC breaks in small plants, and a simple daily control routine.",
    excerpt:
      "PPC full form is production planning and control. See the PPC process step by step, the documents involved, and where small plants lose track.",
    date: "2026-12-15",
    readingTime: "6 min read",
    category: "Industry",
    tags: ["production planning and control", "production planning software", "ppc process", "ppic"],
    coverImage: "/blog/covers/production-planning-and-control-guide.jpg",
    coverWidth: 1600,
    coverHeight: 900,
    coverImageAlt:
      "An order tracker for 12,000 units showing nine stages from planning to dispatch, with the first five done, filling in progress and the rest waiting",
  },
  {
    slug: "fmcg-erp-software-2027",
    title: "FMCG ERP Software: What Manufacturers and Distributors Need in 2027",
    seoTitle: "FMCG ERP Software for Manufacturers and Distributors",
    subtitle: "Batches and expiry, multi-depot stock, credit control, production planning and GST: the features that matter for fast-moving goods.",
    excerpt:
      "Choosing FMCG ERP software? What manufacturers and distributors should check: batch and expiry stock, multi-depot orders, credit control and dispatch.",
    date: "2026-12-14",
    readingTime: "6 min read",
    category: "Industry",
    tags: ["fmcg erp software", "fmcg software", "fmcg manufacturing software", "fmcg distribution software"],
    coverImage: "/blog/covers/fmcg-erp-software-2027.jpg",
    coverWidth: 1600,
    coverHeight: 900,
    coverImageAlt:
      "A depot stock card for mango drink cases listing three batches by expiry date with the earliest marked to pick first, beside a credit check card showing a dealer order on hold",
  },
  {
    slug: "inventory-software-small-business-buyers-guide",
    title: "Inventory Management Software for Small Business: 2027 Buyer's Guide",
    seoTitle: "Inventory Software for Small Business: Buyer's Guide",
    subtitle: "What to check before you buy: multi-location stock, GRN, batch and expiry, reorder rules, barcodes and cost.",
    excerpt:
      "What small businesses should check before buying inventory software: multi-location stock, GRN, batch and expiry, reorder rules, barcodes and cost.",
    date: "2026-12-13",
    readingTime: "6 min read",
    category: "Inventory",
    tags: [
      "inventory management software for small business",
      "stock management software",
      "inventory software India",
      "buyer's guide",
    ],
    coverImage: "/blog/covers/inventory-software-small-business-buyers-guide.jpg",
    coverWidth: 1600,
    coverHeight: 900,
    coverImageAlt:
      "A stock-by-location card for a 500 ml hand wash showing on-hand, reserved and free stock in the main godown, a branch and in transit, below its reorder point with a purchase request raised",
  },
  {
    slug: "erp-implementation-90-day-plan",
    title: "ERP Implementation: A 90-Day Plan for Small and Mid-Size Companies",
    seoTitle: "ERP Implementation: A 90-Day Plan for SMEs",
    subtitle: "Pick one operating loop, clean your data, train by role and go live in phases instead of all at once.",
    excerpt:
      "A week-by-week ERP implementation plan for SMEs: pick one workflow, clean your data, train by role and go live in phases instead of all at once.",
    date: "2026-12-12",
    readingTime: "6 min read",
    category: "ERP Guide",
    tags: ["erp implementation", "erp implementation plan", "erp go-live", "erp for small business"],
    coverImage: "/blog/covers/erp-implementation-90-day-plan.jpg",
    coverWidth: 1600,
    coverHeight: 900,
    coverImageAlt:
      "A rollout plan for a first operating loop, order to dispatch to invoice, with three phases over 90 days: map and clean data, configure and pilot, go live and stabilise",
  },
  {
    slug: "cosmetic-formulation-management",
    title: "Cosmetic Formulation Management: Approved Versions, Cost and Density",
    seoTitle: "Cosmetic Formulation Management: Versions & Cost",
    subtitle: "Keep one approved formula, cost the batch before you quote, and stop production using the wrong trial.",
    excerpt:
      "How cosmetic manufacturers keep one approved formula, cost a batch before quoting, and stop production using the wrong trial. A practical guide.",
    date: "2026-12-11",
    readingTime: "6 min read",
    category: "Industry",
    tags: [
      "cosmetic formulation software",
      "formula management",
      "cosmetic batch costing",
      "cosmetics manufacturing",
    ],
    coverImage: "/blog/covers/cosmetic-formulation-management.jpg",
    coverWidth: 1600,
    coverHeight: 900,
    coverImageAlt:
      "A formula card for a vitamin C face serum, version 4 approved, listing ingredients with percentage, unit, density and cost, over a retired version 3",
  },
  {
    slug: "cosmetics-fmcg-manufacturing-software-2026",
    title: "Cosmetics Manufacturing Software: 8 Operational Gaps Costing You Margin in 2026",
    seoTitle: "Cosmetics Manufacturing Software: 8 Gaps (2026)",
    subtitle: "Compliance documentation, batch traceability, and real batch cost, what's actually broken.",
    excerpt:
      "Where cosmetics and FMCG manufacturers lose margin: batch traceability, formula control, compliance documents and real batch cost, and what to fix.",
    date: "2026-08-17",
    readingTime: "10 min read",
    category: "Industry",
    tags: [
      "cosmetics manufacturing software",
      "FMCG ERP",
      "cosmetics compliance",
      "batch traceability",
      "contract manufacturing",
    ],
    coverImage: "/blog/covers/cosmetics-fmcg-manufacturing-software-2026.jpg",
    coverWidth: 1600,
    coverHeight: 900,
    coverImageAlt:
      "A batch card for 12,000 units of niacinamide toner showing raw material testing, bulk batches, filling, labels and certificate of analysis status",
  },
  {
    slug: "cost-of-disconnected-software-india-smb",
    title: "Why SMBs Lose ₹6.5 Lakh Every Year to Disconnected Software",
    seoTitle: "Cost of Disconnected Software for Indian SMBs",
    subtitle: "Stockouts, missed leads, reconciliation, and GST errors add up fast.",
    excerpt:
      "Stockouts, missed leads, manual reconciliation, and GST errors silently drain SMBs. Here's where the money goes, and how to stop the leak.",
    date: "2026-05-23",
    readingTime: "11 min read",
    category: "ERP Guide",
    tags: [
      "ERP software for distributors",
      "company operating system software",
      "best ERP small business",
      "disconnected software",
      "SMB",
    ],
    coverImage:
      "https://res.cloudinary.com/dnldtmbg5/image/upload/f_auto,q_auto,w_1920,c_limit/v1779474124/ChatGPT_Image_May_22_2026_11_48_03_PM_rit5ui.png",
    coverWidth: 1536,
    coverHeight: 1024,
    coverImageAlt:
      "Infographic: SMBs lose ₹6.5 lakh per year to disconnected tools including Tally, Excel, WhatsApp, and Zoho",
  },
  {
    slug: "gst-erp-software-india-2026",
    title: "GST ERP Software 2026: The Complete Compliance Guide",
    seoTitle: "GST ERP Software 2026: Compliance Guide",
    subtitle: "e-Invoicing, GSTR filing, HSN, and what to look for before you buy.",
    excerpt:
      "Everything businesses need to know about GST-compliant ERP software in 2026: e-invoicing, IRN, GSTR filing, HSN codes, and what to look for before buying.",
    date: "2026-05-19",
    readingTime: "12 min read",
    category: "ERP Guide",
    tags: [
      "GST ERP software 2026",
      "GST invoice software",
      "GST filing software",
      "e-invoicing",
      "GSTR-1",
    ],
    coverImage:
      "https://res.cloudinary.com/dnldtmbg5/image/upload/f_auto,q_auto,w_1920,c_limit/v1779171699/in_the_photo_the_logo_202605191149_sk8ytc.jpg",
    coverWidth: 2752,
    coverHeight: 1536,
    coverImageAlt:
      "GST ERP Software 2026 guide on a laptop screen with Zoveto branding, e-invoicing, GSTR, and compliance icons",
  },
  {
    slug: "zoho-one-vs-zoveto-architecture",
    title: "Zoho One vs Zoveto: The Architectural Difference That Actually Matters",
    seoTitle: "Zoho One vs Zoveto: Architecture Compared",
    subtitle: "45 apps vs one unified platform: what SMBs should know.",
    excerpt:
      "Zoho One bundles many apps that sync; Zoveto runs one operating record. What that difference means for stock, orders and books in Indian SMEs.",
    date: "2026-05-15",
    readingTime: "10 min read",
    category: "Comparisons",
    tags: [
      "Zoho One alternative",
      "Zoho vs Zoveto",
      "Zoho One",
      "ERP comparison",
      "Company Operating System",
    ],
    coverImage:
      "https://res.cloudinary.com/dnldtmbg5/image/upload/f_auto,q_auto,w_1920,c_limit/v1778847699/blog-03_gfonvs.png",
    coverWidth: 1536,
    coverHeight: 1024,
    coverImageAlt:
      "Team reviewing Zoveto dashboard in a warehouse: sales, inventory, and warehouse status on one unified screen",
  },
  {
    slug: "tally-vs-zoveto-cloud-erp-india",
    title: "Tally vs Zoveto: Why Indian Businesses Are Moving to Cloud ERP in 2026",
    seoTitle: "Tally vs Zoveto: Moving to Cloud ERP in India",
    subtitle: "An honest comparison for SMBs.",
    excerpt:
      "An honest comparison of Tally and Zoveto for Indian SMEs: accounting vs operations, inventory, GST billing, multi-user access and when to switch.",
    date: "2026-05-12",
    readingTime: "7 min read",
    category: "Comparisons",
    tags: ["Tally alternative", "Cloud ERP", "Tally vs Zoveto", "ERP comparison"],
    coverImage:
      "https://res.cloudinary.com/dnldtmbg5/image/upload/f_auto,q_auto,w_1920,c_limit/v1778595674/1304efdd-9fa4-4a8c-96f1-45cfc2383e7f_rol6qp.jpg",
    coverWidth: 1279,
    coverHeight: 739,
    coverImageAlt:
      "Business team reviewing Zoveto Cloud ERP on an interactive table: Sales, Finance, Inventory, Logistics, and Payroll modules with operations map in the background",
  },
  {
    slug: "what-is-company-operating-system",
    title: "What Is a Company Operating System?",
    seoTitle: "What Is a Company Operating System (COS)? Meaning",
    subtitle: "The Next Evolution Beyond ERP. A Guide for SMBs.",
    excerpt:
      "A Company Operating System (COS) keeps orders, inventory, warehouse, billing and finance on one record. What it means for a growing Indian business, beyond ERP.",
    date: "2026-05-10",
    readingTime: "9 min read",
    category: "ERP Guide",
    tags: ["company operating system", "ERP", "SMB"],
    coverImage:
      "https://res.cloudinary.com/dnldtmbg5/image/upload/blog001_b4sbzu.jpg",
    coverWidth: 1220,
    coverHeight: 861,
    coverImageAlt:
      "Zoveto dashboard and warehouse operations: inventory, CRM pipeline, and analytics",
  },
];

/** Returns a single post by slug, or undefined if not found. */
export function getBlogPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}

/** Returns all slugs, used by generateStaticParams. */
export function getAllBlogSlugs(): string[] {
  return BLOG_POSTS.map((p) => p.slug);
}

/** Tailwind aspect class from cover intrinsic size (avoids letterboxing or heavy crop). */
export function getBlogCoverAspectClass(width?: number, height?: number): string {
  if (!width || !height) return "aspect-[16/9]";
  const ratio = width / height;
  if (ratio >= 1.7) return "aspect-[16/9]";
  if (ratio >= 1.4) return "aspect-[3/2]";
  return "aspect-[4/3]";
}

/** Format date for display: "10 May 2026" */
export function formatBlogDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}


