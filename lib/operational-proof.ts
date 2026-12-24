import type { OperationalProof } from "@/types";

export const operationalProofs: OperationalProof[] = [
  {
    slug: "inventory-chaos",
    industryTag: "Inventory",
    title: "Stock Mismatch: From Inventory Chaos to Warehouse Control",
    before: ["No SKU tracking", "Manual counting", "Dispatch errors", "Stock mismatch"],
    after: ["Barcode-based tracking", "Zone-level inventory", "Posted movement updates", "Variances routed to a queue"],
    systemActions: ["SKU mapping", "Zone allocation", "Scan validation", "Dispatch workflow"],
    outcomeMetrics: ["Scan-checked pick and dispatch", "Stock on one ledger", "Mismatches routed to a queue"],
    ctaLabel: "View system flow",
    problemSummary:
      "The system says 200 cartons, the godown has fewer, and nobody can say where the gap came from. Stock truth lives in spreadsheets and memory, dispatch runs on verbal handoffs, and mismatches surface only when a customer complains or the CA asks at year-end. This page explains why physical and system stock drift apart in Indian godowns, how to trace each cause, and the warehouse flow that stops the drift.",
    metaTitle: "Stock Mismatch in the Warehouse: Causes and Fixes | Zoveto",
    metaDescription:
      "Why physical and system stock drift apart in Indian godowns, how to find each cause, and how scan gates, bins and variance queues stop the drift.",
    currentRealitySteps: [
      { label: "Inbound", detail: "GRN on paper or WhatsApp photo; SKU optional" },
      { label: "Storage", detail: "Bin location in someone’s head; recount when disputed" },
      { label: "Pick", detail: "Pick list from Excel; substitutions not logged" },
      { label: "Dispatch", detail: "Gate pass vs system often disagree" },
      { label: "Finance", detail: "Month-end stock journals chase operations" },
    ],
    redesignSteps: [
      { label: "Master SKUs", detail: "Every sellable and raw item mapped once" },
      { label: "Zone + bin", detail: "Putaway rules; pick paths by zone" },
      { label: "Scan gates", detail: "Pick and dispatch require scan confirmation" },
      { label: "Live ledger", detail: "Inventory and dispatch status one source" },
      { label: "Exceptions", detail: "Short picks and variances route to a queue" },
    ],
    insideZoveto: [
      { module: "WMS", note: "Receiving, putaway, pick, pack, dispatch" },
      { module: "ERP", note: "Stock valuation and postings tied to movements" },
    ],
    impactMetrics: [
      { metric: "Stock mismatches", context: "Count system vs physical variances before and after scan gates at pick and dispatch" },
      { metric: "Dispatch cycle time", context: "Time from pick release to gate pass, on your own SKU mix" },
      { metric: "Dispatch errors", context: "Wrong SKU and short-ship tickets, compared with the quarter before go-live" },
    ],
    guide: [
      {
        h2: "Why physical stock and system stock stop matching",
        paragraphs: [
          "A stock mismatch is rarely one big theft or one bad count. It is a series of small movements that happened on the floor but never became a transaction, or became the wrong one. In distributor and manufacturer godowns across India the same causes come up again and again:",
        ],
        bullets: [
          "Receipts entered from the supplier's challan instead of what was actually unloaded, so a short or damaged delivery enters the books as full.",
          "Cartons shifted between racks, or between two godowns, with no transfer entry, so the item exists but not where the system says.",
          "Substitutions at pick: the picker sends a similar SKU or a different batch because the right one was hard to find, and nobody records the swap.",
          "Customer returns stacked in a corner and either never entered or put back into saleable stock without inspection.",
          "Damage, samples and free goods given out on a verbal instruction and written off months later, if at all.",
          "Cartons and loose units of the same item mixed up when entries are made in bulk at the end of the day.",
          "Counts taken while goods are still moving, so the count and the system are measuring two different moments.",
        ],
      },
      {
        h2: "Trace the cause before you adjust the number",
        paragraphs: [
          "The common fix is a lump adjustment at month-end or year-end: count, compare, post the difference, move on. That squares the closing stock but throws away the one thing you need, which is the reason. Next month the same gap opens again.",
          "A better first pass takes a small sample. Pick the fast-moving items that cause the most customer complaints, count them bin by bin while receiving and dispatch for those items are paused, and compare with the system for each location rather than as one total. For every variance, look at the last few movements of that item: the last receipt, the last transfer, the last pick and any return. Most gaps can be put in one of the buckets above. Once you know which bucket is largest, you know which step of the flow needs a control first.",
        ],
      },
      {
        h2: "The controls that stop the drift, step by step",
        paragraphs: [
          "The redesign above works because every physical move becomes a recorded event at the moment it happens, and the record cannot move ahead of the goods. In Zoveto that looks like this:",
        ],
        bullets: [
          "Receiving: goods are received against the purchase order, and short, excess or damaged quantities are recorded as receiving exceptions at the dock. Stock that needs inspection sits on QC hold and cannot be promised to a customer until it is cleared.",
          "Put away: cleared stock goes to a rack and bin, and the location updates with every move. Transfers between godowns carry an in-transit state until the receiving site confirms them.",
          "Pick: pick lists come from confirmed orders, and each pick is confirmed by scan, which is what stops the wrong SKU or batch going into the box. For dated goods, FIFO or FEFO decides which batch is picked first.",
          "Dispatch: the dispatch gate checks every line, and a line without a cost or HSN code is held before it can produce a wrong GST invoice. The tax invoice, and the e-invoice and e-way bill where a GSP is configured, are prepared from the quantity that actually shipped.",
          "Returns: goods that come back are received against the original dispatch with a reason, so stock reopens correctly and the customer's history shows what happened.",
          "Counts: cycle count sessions run on one section or a set of SKUs at a time, damage is recorded separately, and a system versus ledger view shows each variance. An adjustment is a recorded event with a person against it, never a silent edit.",
        ],
      },
      {
        h2: "Why the books stop arguing with the godown",
        paragraphs: [
          "In a split setup the godown keeps a register or an Excel sheet and accounts keeps stock in Tally, so a mismatch is really two mismatches: floor versus register, and register versus books. In Zoveto, receipts, issues, transfers and dispatches post to the ledger as they happen, so stock value in the balance sheet comes from the same movements the warehouse recorded. GSTR-1 and GSTR-3B packs are prepared from the same posted invoices for your CA to file, and a one-way XML export lets a CA who still works in Tally open the books there.",
          "Variances and held dispatches also surface as exceptions in Command Center, and owners can ask Zovi on WhatsApp for today's stock or pending dispatches. The owner sees the problem the same day instead of at the annual count.",
        ],
      },
      {
        h2: "Rolling it out in one godown first",
        paragraphs: [
          "Do not try to fix every location at once. Clean the item masters first: one code per sellable item, the right unit, the HSN code and the cost. Agree opening stock by bin for one godown with your CA, label the bins, and run receive-to-dispatch through scans there for a few weeks. Count a sample of fast movers every week and read the variance list, not just the total. When the variance list is short and its causes are understood, extend the same standards to the next godown and to branch transfers.",
        ],
      },
      {
        h2: "Who this pattern fits",
        paragraphs: [
          "It fits distributors, stockists, trading companies and manufacturers with hundreds or thousands of SKUs, more than one person touching each order, and often more than one godown, where a wrong carton means a wrong GST invoice and an unhappy dealer. It is overkill for a single counter with a few dozen items, where a billing app and a monthly count will do.",
        ],
      },
    ],
    faqs: [
      {
        q: "Why does our system stock never match the godown?",
        a: "Usually because some physical movements never become transactions: short receipts entered as full, transfers between racks or godowns with no entry, substitutions at pick, returns that are not received back, and damage written off verbally. Each one is small; together they make the system and the floor drift apart.",
      },
      {
        q: "Should we just adjust the system to match the physical count?",
        a: "Only after you know why the gap exists. A lump adjustment squares closing stock but hides the cause, so the gap comes back. In Zoveto an adjustment is a recorded event with a person against it, and the system versus ledger view shows each variance so it can be investigated first.",
      },
      {
        q: "How often should we count stock?",
        a: "Count small and often instead of once a year. Zoveto runs cycle count sessions on one section or a set of SKUs at a time, so fast movers and problem items can be counted regularly without shutting the whole godown.",
      },
      {
        q: "Do we need barcode scanners to start?",
        a: "Scanning for receiving, picking, packing and counts is mobile-ready, and barcode labels print from the same stock record the invoice uses, so you can start with phones on the floor and add dedicated scanners where volume justifies them.",
      },
      {
        q: "Can this work across several godowns or branches?",
        a: "Yes. Stock is scoped per site, with transfers, in-transit quantities and ageing per location, so a carton moved between godowns is never counted in both places or in neither.",
      },
      {
        q: "How can we see this on our own stock?",
        a: "Book a founder-led walkthrough with your item list and a day of receiving and dispatch from one godown. Qualified teams get a 15-day free trial on the plan they choose; there is no free tier.",
      },
    ],
    related: [
      { href: "/warehouse-management-system-india", label: "Warehouse management system for India" },
      { href: "/inventory-management-software-india", label: "Inventory management software" },
      { href: "/modules/wms", label: "WMS module details" },
      { href: "/command-center", label: "Command Center: exceptions for owners" },
      { href: "/reorder-point-calculator", label: "Free reorder point calculator" },
      { href: "/blog/spare-parts-inventory-management", label: "Spare parts inventory management" },
      { href: "/contact#demo", label: "Book a demo on your own stock" },
    ],
  },
  {
    slug: "manual-orders",
    industryTag: "Orders",
    title: "From Manual Orders to Automated Flow Control",
    before: ["WhatsApp orders", "Duplicate entries", "Missing dispatch", "Late invoicing"],
    after: ["Structured order pipeline", "Single source of truth", "Auto warehouse sync", "Instant invoicing"],
    systemActions: [
      "Pipeline stages & validation",
      "Single order record",
      "Warehouse sync on stage change",
      "Invoicing when dispatch-ready",
    ],
    outcomeMetrics: ["One order record from entry to dispatch", "Errors caught before dispatch"],
    ctaLabel: "View system flow",
    problemSummary:
      "Orders arrive on calls and chats, get retyped into sheets, and lose linkage to stock and billing, so revenue recognition lags and mistakes multiply.",
    metaTitle: "Manual Orders to Order Flow Control | Zoveto",
    metaDescription:
      "How a trading business moves from orders on WhatsApp and paper to a controlled flow: order capture, stock check, dispatch and invoice in Zoveto.",
    currentRealitySteps: [
      { label: "Capture", detail: "Screenshots and voice notes to an order desk" },
      { label: "Entry", detail: "Parallel Excel and Tally entries; version drift" },
      { label: "Credit check", detail: "Ad hoc; often skipped under load" },
      { label: "Warehouse", detail: "No pick until someone forwards the thread" },
      { label: "Invoice", detail: "Raised after follow-ups; revenue timing slips" },
    ],
    redesignSteps: [
      { label: "Structured capture", detail: "Templates and mandatory fields at entry" },
      { label: "Single record", detail: "One order ID from quote to cash" },
      { label: "Stage rules", detail: "Validations and approvals between stages" },
      { label: "Auto sync", detail: "Pick list and availability without retyping" },
      { label: "Invoice trigger", detail: "On dispatch-ready or policy milestone" },
    ],
    insideZoveto: [
      { module: "CRM", note: "Leads, quotes, and order timeline" },
      { module: "WMS", note: "Pick, pack, dispatch driven from the same order" },
      { module: "ERP", note: "Billing and revenue alignment to fulfilment" },
    ],
    impactMetrics: [
      { metric: "Order processing time", context: "Order entry to dispatch-ready, against your own prior median for the same order types" },
      { metric: "Order errors", context: "Wrong item, duplicate line and missed dispatch incidents, against your own baseline" },
    ],
  },
  {
    slug: "excel-tally-unified",
    industryTag: "Finance & ERP",
    title: "From Excel + Tally to Unified Operating System",
    before: ["Split systems", "Manual reconciliation", "No visibility"],
    after: ["Connected teams", "Live financial ops", "Cross-functional visibility"],
    systemActions: ["Master data sync", "Role workflows", "Live postings", "Exception routing"],
    outcomeMetrics: ["Reconciliation from one ledger", "Single dashboard truth"],
    ctaLabel: "View system flow",
    problemSummary:
      "Sales and ops live in Excel while finance lives in Tally, so nobody sees the same numbers until week-end merges and arguments.",
    metaTitle: "Excel + Tally to One Operating System | Zoveto",
    metaDescription:
      "Split systems and manual reconciliation. How connected teams, live financial ops, and one dashboard replace the merge cycle, pattern-led proof.",
    currentRealitySteps: [
      { label: "Sales sheet", detail: "Prices and schemes edited without version control" },
      { label: "Ops tracker", detail: "Second workbook for orders and dispatch" },
      { label: "Tally", detail: "Posting batch after someone reconciles both" },
      { label: "Management", detail: "Screenshots for reviews; no drill-down" },
    ],
    redesignSteps: [
      { label: "Shared master", detail: "Customers, items, and schemes in one place" },
      { label: "Workflow roles", detail: "Who can move which state; audit trail built in" },
      { label: "Live postings", detail: "Operational events feed finance the same day" },
      { label: "One dashboard", detail: "Order, stock, and cash signals together" },
    ],
    insideZoveto: [
      { module: "ERP", note: "Ledger, AR/AP, and operational postings" },
      { module: "CRM", note: "Commercial truth feeding fulfilment and cash" },
      { module: "WMS", note: "Stock movements reflected without manual bridge" },
      { module: "HRMS", note: "People cost and attendance in the same review cycle" },
    ],
    impactMetrics: [
      { metric: "Reconciliation time", context: "Sheet-to-Tally merge time today, against close steps on a single ledger" },
      { metric: "Single dashboard truth", context: "One view for owner and HODs instead of three file versions" },
    ],
  },
];

export function getProofBySlug(slug: string): OperationalProof | undefined {
  return operationalProofs.find((p) => p.slug === slug);
}

export function getAllProofSlugs(): string[] {
  return operationalProofs.map((p) => p.slug);
}

const MODULE_TO_PROOF_SLUGS: Record<string, string[]> = {
  inventory: ["inventory-chaos"],
  wms: ["inventory-chaos"],
  crm: ["manual-orders"],
  finance: ["excel-tally-unified"],
  hrms: ["excel-tally-unified"],
  analytics: ["excel-tally-unified", "manual-orders"],
};

export function getProofsForModuleSlug(moduleSlug: string): OperationalProof[] {
  const slugs = MODULE_TO_PROOF_SLUGS[moduleSlug];
  if (!slugs?.length) return [];
  return slugs
    .map((s) => getProofBySlug(s))
    .filter((p): p is OperationalProof => Boolean(p));
}
