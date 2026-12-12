import type { Industry } from "@/types";
import { SPARE_PARTS_PHASE1_FAQS } from "@/lib/phase1-spare-parts-industry";
import { Factory, ShoppingCart, Package, Warehouse, BrickWall, FlaskConical, type LucideIcon } from "lucide-react";

export interface IndustryWithIcon extends Industry {
  icon: LucideIcon;
}

/** Shipped industry URLs - single source for SSG, sitemap, and internal links. */
export const PUBLIC_INDUSTRY_SLUGS = [
  "manufacturing",
  "distribution",
  "spare-parts-trading",
  "warehousing",
  "stone-marble-tiles",
  "cosmetics-fmcg",
] as const;

export type PublicIndustrySlug = (typeof PUBLIC_INDUSTRY_SLUGS)[number];

export function isPublicIndustrySlug(slug: string): slug is PublicIndustrySlug {
  return (PUBLIC_INDUSTRY_SLUGS as readonly string[]).includes(slug);
}

export function getIndustryBySlug(slug: string): IndustryWithIcon | undefined {
  return industries.find((i) => i.slug === slug);
}

export function getPublicIndustries(): IndustryWithIcon[] {
  return PUBLIC_INDUSTRY_SLUGS.map((slug) => industries.find((i) => i.slug === slug)).filter(
    (x): x is IndustryWithIcon => x !== undefined,
  );
}

/** Concatenated marketing copy for word-count tests (no JSX). */
export function industryCopyPlainText(data: Industry): string {
  const play = data.modulePlaybooks.map((p) => `${p.title} ${p.body}`).join(" ");
  const flow = data.systemFlowSteps.map((s) => `${s.title} ${s.detail}`).join(" ");
  const pains = data.painPoints.map((p) => `${p.title} ${p.description}`).join(" ");
  const wf = data.workflow.map((w) => `${w.stage} ${w.before} ${w.after}`).join(" ");
  const rel = Object.values(data.moduleRelevance).join(" ");
  const faqText = data.faqs.map((f) => `${f.q} ${f.a}`).join(" ");
  return [
    data.headline,
    data.heroSub,
    data.directAnswer,
    faqText,
    pains,
    wf,
    rel,
    play,
    flow,
    ...data.outcomes,
    ...data.proofPoints,
  ].join(" ");
}

export const industries: IndustryWithIcon[] = [
  {
    slug: "manufacturing",
    name: "Manufacturing",
    h1IndustryPhrase: "manufacturing",
    icon: Factory,
    headline: "Shop orders, BOM, and stock on one posted record",
    heroSub:
      "When purchase, production, QC, warehouse, and finance each live in a different file, you get production delays from disconnected systems, no trustworthy real-time inventory picture, and dispatch coordination that still runs on calls. Zoveto is built so a shop-floor event, a stock move, and a finance voucher trace back to the same transaction, not three versions of the truth. On the floor that means part recipes and BOMs, production orders, a daily plan, a machine board and operator screen, job-work, and quality loops with SOPs and kaizen.",
    metaTitle: "Manufacturing ERP Software | Zoveto",
    metaDescription:
      "Run your entire manufacturing operations on one system. Inventory, orders, dispatch, and finance in one platform.",
    painPoints: [
      {
        title: "Production delays from disconnected systems",
        description:
          "Planning lives in a sheet, execution on the floor, and inventory in another tool. When something slips, nobody sees the same bottleneck at the same time.",
      },
      {
        title: "No real-time inventory visibility",
        description:
          "Raw, WIP, and finished goods drift apart from what purchasing thinks is on hand. You reorder off stale numbers or stop a line because a part “should” be there.",
      },
      {
        title: "Manual dispatch coordination",
        description:
          "FG readiness, pick instructions, and transport handoffs are coordinated in chats. One missed message becomes a missed slot or a wrong shipment.",
      },
      {
        title: "BOM drift and rework",
        description:
          "Bills of material do not match what was actually issued. Rework and scrap show up late, and costing never lines up with reality.",
      },
      {
        title: "Weak QC and batch trace",
        description:
          "When a batch fails, tracing material back to supplier lots and forward to customers is slow. Audit questions turn into archaeology.",
      },
      {
        title: "Financial posting lags operations",
        description:
          "Vouchers are typed again after the plant already moved stock. Margin and WIP visibility arrive days after decisions were already made.",
      },
      {
        title: "Dispatch without a single execution queue",
        description:
          "Orders, priorities, and dock capacity are not one list. Teams improvise who ships first, and exceptions hide until a customer escalates.",
      },
      {
        title: "SOPs and improvement ideas live in binders",
        description:
          "The right way to run a machine sits in a file nobody opens, 5S audits are paper, and good kaizen ideas from the floor are forgotten by the next shift.",
      },
    ],
    workflow: [
      {
        stage: "Daily plan and machines",
        before: "The day's production plan is a whiteboard photo; machine status is a walk around the shop.",
        after: "A daily plan, a machine board and an operator screen show what each line runs today, with OEE from the same records.",
      },
      {
        stage: "PO and raw material",
        before: "Manual entry and delayed stock checks before someone releases material.",
        after: "GRN tied to approved PO, QC at gate, and stock posted before issue to production.",
      },
      {
        stage: "Work in progress",
        before: "Whiteboards and side spreadsheets for what each line is running.",
        after: "Work orders and consumption visible to planning, stores, and finance from the same run.",
      },
      {
        stage: "BOM consumption",
        before: "Month-end true-up between issued material and what the BOM “should” have used.",
        after: "Issue and return movements post against the BOM so variance is visible while the shift is still warm.",
      },
      {
        stage: "Finished goods and dispatch",
        before: "FG exists in someone’s head until paperwork catches up tomorrow.",
        after: "FG posts when pallets close, and pick and dispatch tasks are issued from posted availability.",
      },
      {
        stage: "Job-work",
        before: "Material sent to a job-worker is tracked in a register, and what came back is a guess at month end.",
        after: "Job-work is recorded against the production order, so material out and finished parts back are on the same record.",
      },
      {
        stage: "Quality and kaizen",
        before: "SOPs in binders, training on the job, and 5S audits on paper.",
        after: "An SOP engine, training records, gate compliance, 5S audits and kaizen ideas sit next to the production they apply to.",
      },
      {
        stage: "Invoicing and compliance",
        before: "Billing re-keyed from dispatch notes; GST lines rebuilt under pressure.",
        after: "Invoice and e-way context pulled from the same dispatch record the warehouse already closed.",
      },
    ],
    relevantModules: ["inventory", "wms", "crm", "finance", "analytics"],
    moduleRelevance: {
      inventory:
        "Multi-location raw, WIP, and FG with movements tied to production and dispatch, not a parallel sheet.",
      wms: "Directed putaway, pick, pack, and gate discipline so dispatch is executed, not negotiated in chat.",
      crm: "Customer commitments and delivery promises stay next to order history so sales does not over-promise capacity.",
      finance: "GST-aligned vouchers and costing that inherit quantities and values from posted operations work.",
      analytics: "Throughput, exceptions, and stock aging built from the same ledger operations already posted.",
    },
    modulePlaybooks: [
      {
        id: "command-center",
        title: "Command Center",
        href: "/modules/analytics",
        body: "Manufacturing leadership needs one place where orders, material risk, dock pressure, and cash signals read from the same operational spine, not a Friday pack of screenshots. Command Center in Zoveto is the control view over posted work: what is late, what is blocked, where inventory is breaching rules, and which customer commitments are riding on today’s run. Because the underlying data is shared with execution modules, the view is not a second model you have to reconcile; it is the same movements your teams already captured when they received, issued, produced, and shipped.",
      },
      {
        id: "operations",
        title: "Operations",
        href: "/modules/wms",
        body: "Operations for a plant is the chain from work order release to FG ready to ship: staging, picking, packing, gate control, and handoff to transport. Zoveto treats that as an accountable queue rather than a set of heroic habits. Tasks are issued from posted stock, exceptions surface when scans or checks fail, and dispatch is not “someone called the transporter.” That is how you reduce coordination drag without pretending software replaces judgment, judgment gets cleaner inputs and an audit trail.",
      },
      {
        id: "inventory",
        title: "Inventory",
        href: "/modules/inventory",
        body: "Manufacturing inventory is not only “how many boxes.” It is batches, locations, reservations against orders, and the integrity of BOM consumption. Zoveto inventory is written by operational events: GRN, issue to WO, return from production, FG receipt, transfer, dispatch. When purchasing looks at on-hand, they are looking at what operations already proved, not a number that was true last Sunday after a wall count.",
      },
      {
        id: "crm",
        title: "CRM",
        href: "/modules/crm",
        body: "Even in manufacturing, revenue still starts as a promise: delivery date, configuration, and credit posture. CRM in Zoveto keeps customer truth adjacent to operational truth so a salesperson cannot confirm a ship date that the plant and warehouse cannot support. Quotes and orders inherit the same item, price, and tax discipline you expect downstream, which shortens the path from verbal win to a clean posted order.",
      },
      {
        id: "finance",
        title: "Finance",
        href: "/modules/finance",
        body: "Finance should post what operations already decided in weight, quantity, and value, not rebuild it from PDFs. Zoveto finance is designed around vouchers that trace to source movements: purchase, production, dispatch, and returns. That is how you get faster reconciliation, cleaner GST treatment, and less month-end rescue work, because the operational story and the ledger story are the same story told once.",
      },
    ],
    systemFlowSteps: [
      {
        title: "Order or work order confirmed",
        detail: "Demand enters as a sales order or internal work order with priorities your plant already recognizes.",
      },
      {
        title: "Automatic inventory reservation",
        detail: "Available and planned stock is checked against rules; reservations reduce double-promising the same lot.",
      },
      {
        title: "Issue and production posting",
        detail: "Material issues and receipts post against work orders so WIP and variance are visible during the run.",
      },
      {
        title: "FG receipt and warehouse allocation",
        detail: "Finished goods land in bin strategy you defined; dispatch picks are generated from posted FG, not guesses.",
      },
      {
        title: "Dispatch execution and scan gates",
        detail: "Pick, pack, and gate checks write the same dispatch record finance will invoice from.",
      },
      {
        title: "Invoice, GST context, and tracking handoff",
        detail: "Billing pulls from dispatch; customer tracking information stays tied to the same order thread.",
      },
    ],
    outcomes: [
      "Reduced operational delays from fewer handoffs between disconnected tools",
      "Faster order-to-dispatch cycles when picking and billing read the same execution record",
      "Improved inventory accuracy because movements post at the time of work, not after the fact",
      "Better visibility across teams when planning, plant, warehouse, and accounts share one spine",
    ],
    proofPoints: [
      "A plant workspace in the product today: part recipes, production orders, machines, daily plan, machine board, operator screen, OEE, job-work and analytics.",
      "Quality loops beside production: SOP engine, training, gate compliance, quality memory, 5S audits and kaizen ideas.",
      "Real workflows across ERP, WMS, and CRM, not a dashboard that decorates spreadsheets still living underneath.",
      "Formula-led plants (cosmetics, personal care, FMCG) get the formula and PPIC variant on the cosmetics page.",
    ],
    homepageFeatures: [
      "BOM and shop-floor alignment",
      "Live stock tied to production",
      "Dispatch and gate discipline",
      "GST-ready finance chain",
    ],
    directAnswer:
      "Manufacturing teams lose margin when shop-floor moves, WIP, and finance vouchers describe three different truths.\nZoveto is a Company Operating System that posts production, stock, and billing on one chain for plants scaling past spreadsheet bridges.",
    faqs: [
      {
        q: "What should manufacturing SMBs validate first in Zoveto?",
        a: "BOM issue to GL impact, batch trace forward and back, and whether dispatch closure drives invoicing without re-keying. If those three are weak, dashboards will not save you.",
      },
      {
        q: "How does Zoveto help with production delays from disconnected systems?",
        a: "By tying planning signals to posted availability and shop-floor events so purchasing and plant see the same bottleneck at the same time, not three reconciled versions on Monday.",
      },
      {
        q: "Can Zoveto handle GST for job work and returns in manufacturing?",
        a: "GST flows should inherit from posted material and dispatch context. Bring your scenarios to a demo so credit notes, job work, and branch transfers map cleanly to how you actually operate.",
      },
      {
        q: "When is Zoveto not the right fit for a plant?",
        a: "When you need deep global MRP, PLM, or multi-country consolidation on day one beyond Zoveto’s current SMB-focused footprint, be honest about template depth versus team size.",
      },
      {
        q: "What does Zoveto run on the shop floor?",
        a: "Part recipes and BOMs, production orders, machines, a daily plan, a machine board, an operator screen, OEE and job-work. It is a production and quality workspace on the same record as stock and finance, not a certified MES.",
      },
      {
        q: "Does Zoveto include quality management and kaizen?",
        a: "Yes, as quality records and checklists: an SOP engine, training, gate compliance, quality memory, 5S audits and kaizen ideas. Zoveto is not FDA or WHO-GMP certified software, and it does not replace your certification body.",
      },
      {
        q: "We make cosmetics or FMCG products. Which page fits?",
        a: "The cosmetics and FMCG page covers the formula-led variant: approved formulas, samples, artwork approval, packaging BOM and the nine-stage PPIC tracker from planning to dispatch.",
      },
      {
        q: "How do we onboard without stopping the line?",
        a: "Phased cutover by workflow, raw issue, production posting, dispatch, so training tracks real daily screens instead of big-bang go-live roulette.",
      },
    ],
  },
  {
    slug: "distribution",
    name: "Distribution",
    h1IndustryPhrase: "distribution",
    icon: ShoppingCart,
    headline: "Depot, van, credit, and GST on one thread",
    heroSub:
      "Distribution and high-volume trading share the same failure mode: order tracking gaps, stock mismatches across locations, and delayed fulfillment because secondary sales, transfers, and billing are not one continuous workflow. Zoveto connects beat coverage, depot balances, credit discipline, and posted dispatch so your team stops rebuilding reality at the end of the week.",
    metaTitle: "Distribution ERP Software | Zoveto",
    metaDescription:
      "Run your entire distribution operations on one system. Inventory, orders, dispatch, and finance in one platform.",
    painPoints: [
      {
        title: "Order tracking gaps",
        description:
          "A van beat, a depot pick, and an invoice can describe three different states of the same order. Customer service learns the truth last.",
      },
      {
        title: "Stock mismatches across locations",
        description:
          "Hub A thinks it can fulfill while Hub B already committed the same pool. Transfers become emergency trucks instead of planned moves.",
      },
      {
        title: "Delayed fulfillment",
        description:
          "Cutoffs slip because picking waves, credit blocks, and transport booking are not driven off one priority queue.",
      },
      {
        title: "Margin blind spots on schemes",
        description:
          "Discounts and schemes live in inboxes and side sheets. You discover margin leakage after the goods already moved.",
      },
      {
        title: "Credit and collections disconnected from sales",
        description:
          "Sales does not see the same aging and limit posture as finance. Holds are either too late or too blunt.",
      },
      {
        title: "Secondary sales visibility lag",
        description:
          "Sell-through shows up days late, so replenishment chases old news and expiry risk grows in slow lanes.",
      },
      {
        title: "GST and line matching noise",
        description:
          "Purchase, transfer, and sales lines are hard to tie cleanly when the operational record is fragmented.",
      },
    ],
    workflow: [
      {
        stage: "Beat and secondary capture",
        before: "Delayed sheets and partial WhatsApp pictures of what moved at outlets.",
        after: "Structured capture at visit close so sell-through is posted into the same model as depot stock.",
      },
      {
        stage: "Depot transfers",
        before: "Phone requests and reactive shuttles between cities.",
        after: "Suggested transfers from cover days and posted in-transit so both sides agree on the move.",
      },
      {
        stage: "Picking and dispatch",
        before: "Static routes and night-batch invoicing that hide what actually shipped.",
        after: "Wave-friendly picking with dispatch scans that become the billing anchor the same day.",
      },
      {
        stage: "Credit control",
        before: "Excel aging that sales argues with instead of following.",
        after: "Limits and holds enforced at order confirmation so exceptions are explicit, not accidental.",
      },
      {
        stage: "Ledger discipline",
        before: "Multi-day matching marathons after month close.",
        after: "Matched lines from posted operational events so recon is tracing, not reconstruction.",
      },
    ],
    relevantModules: ["crm", "wms", "inventory", "finance", "analytics"],
    moduleRelevance: {
      crm: "Beats, visits, and outlet history tied to orders so field teams sell with the same truth as the back office.",
      wms: "Pick waves and dispatch execution that do not depend on tribal route memory.",
      inventory: "Depot, van, and in-transit visibility with FEFO discipline where shelf life matters.",
      finance: "Invoices, credit notes, and party ledgers aligned to posted dispatch and returns.",
      analytics: "Route and depot scorecards from posted sales, not a parallel MIS rebuild.",
    },
    modulePlaybooks: [
      {
        id: "command-center",
        title: "Command Center",
        href: "/modules/analytics",
        body: "Distribution control is coverage, stock posture, and cash risk at once. Command Center pulls those signals from posted beats, transfers, picks, and collections so you can steer daily, not after the damage is already in the depot. Because it reads the same transactions your teams already captured, it avoids the classic “dashboard vs reality” split that makes leadership stop trusting software.",
      },
      {
        id: "operations",
        title: "Operations",
        href: "/modules/wms",
        body: "Operations here is the disciplined path from order release to truck out: allocation, pick tasks, pack checks, and gate evidence. Zoveto issues work from availability and rules, so fulfillment delays show up as explicit queue problems rather than mysterious “someone forgot.” That is the operational backbone that closes order tracking gaps without adding another chat channel.",
      },
      {
        id: "inventory",
        title: "Inventory",
        href: "/modules/inventory",
        body: "Multi-location inventory for distributors is only useful if transfers, reservations, and van stock are first-class citizens. Zoveto ties stock to movements your hubs already perform, which is how you stop mismatches between what the system says and what the floor can actually ship. When expiry matters, FEFO is an execution rule, not a sticker on a process document.",
      },
      {
        id: "crm",
        title: "CRM",
        href: "/modules/crm",
        body: "Distribution revenue is relationship-heavy: schemes, credit, delivery promises, and dispute history. CRM in Zoveto keeps that context next to operational constraints so reps do not win a deal your warehouse cannot honor. From lead to order, the thread stays continuous, which tightens quotation cycles and reduces rework from mis-set expectations.",
      },
      {
        id: "finance",
        title: "Finance",
        href: "/modules/finance",
        body: "Finance for distributors is GST lines, credit exposure, returns, and settlement discipline tied to what actually moved. Zoveto finance inherits dispatch and return postings so invoices are not a second project after the truck left. That is how you reduce filing-week rescue work: fewer mismatched lines because fewer duplicate entry paths.",
      },
    ],
    systemFlowSteps: [
      { title: "Order received", detail: "Credit, price, and availability checks run before the order is treated as firm demand." },
      { title: "Automatic entry into operations queue", detail: "Eligible orders become pick waves and tasks without retyping into a warehouse tool." },
      { title: "Inventory check and allocation", detail: "Stock is reserved from posted balances at the right depot or van location." },
      { title: "Warehouse allocation and pick execution", detail: "Pickers follow scan-backed tasks; exceptions are recorded, not silently overwritten." },
      { title: "Dispatch and proof of handoff", detail: "Gate and carrier context posts to the same record customer service can read." },
      { title: "Invoice and GST context", detail: "Finance issues billing from dispatch truth, not a parallel spreadsheet version." },
      { title: "Tracking and collections cadence", detail: "Customer-facing status and internal aging follow the same order thread." },
    ],
    outcomes: [
      "Fewer fulfillment surprises when picking and billing share one dispatch anchor",
      "Tighter credit execution when limits are enforced at order time, not after shipment",
      "Better cross-location accuracy when transfers and reservations post as operations happen",
      "Clearer leadership visibility when route and depot performance read from posted activity",
    ],
    proofPoints: [
      "Built as a modular operating system, add discipline to WMS without abandoning your commercial workflow.",
      "Deployed architecture meant for real distribution: beats, depots, GST, and high SKU counts.",
      "Workflow-first: the product is judged by posted movements, not by how pretty an empty dashboard looks.",
    ],
    homepageFeatures: [
      "Beat-to-depot visibility",
      "Credit-aware order flow",
      "Wave picking and dispatch",
      "GST-tied invoicing",
    ],
    directAnswer:
      "Distribution breaks when beats, depots, and HO disagree on stock while credit ships anyway.\nZoveto is a Company Operating System that keeps route sales, transfers, dispatch, and GST billing on one posted record for high-volume distributors.",
    faqs: [
      {
        q: "How does Zoveto reduce depot stock mismatch for distributors?",
        a: "Posted transfers, reservations at quote time, and dispatch closure that finance reads, fewer shadow sheets at branches when everyone pulls from the same ledger.",
      },
      {
        q: "What credit controls should distributors expect?",
        a: "Limits enforced when orders are saved, overdue tasks tied to customers, and visibility for leadership before trucks leave, not only after month-end aging reports.",
      },
      {
        q: "Can van sales and HO run on the same OS?",
        a: "Yes for the workflows Zoveto targets, mobile usability and branch governance still need process owners; software exposes violations faster when rules exist.",
      },
      {
        q: "How is GST handled across depots?",
        a: "Invoices and credit notes should trace to posted movements per entity rules. Multi-registration setups should be mapped in discovery, not assumed from a brochure.",
      },
      {
        q: "Where should a distributor read next?",
        a: "Compare warehouse and inventory pages, the FAQ hub, then book a demo with your SKU and branch counts so scope stays honest.",
      },
    ],
  },
  {
    slug: "spare-parts-trading",
    name: "Spare parts trading",
    h1IndustryPhrase: "spare parts trading",
    icon: Package,
    headline: "Dense SKUs, quotes, picks, and dues without tribal memory",
    heroSub:
      "Spare parts trading is SKU chaos at scale: thousands of near-identical lines, branch rules that drift, slow quotation cycles because nobody trusts stock without calling the warehouse, and demand visibility that disappears into personal WhatsApp threads. Zoveto treats catalog, availability, quote-to-order, pick verification, and receivables as one system so a parts business runs on rules instead of hero clerks.",
    metaTitle: "Spare Parts Trading ERP Software | Zoveto",
    metaDescription:
      "Run your entire spare parts trading operations on one system. Inventory, orders, dispatch, and finance in one platform.",
    painPoints: [
      {
        title: "SKU chaos at thousands of lines",
        description:
          "Look-alike codes, supersessions, and pack sizes create wrong picks and expensive credits when verification is weak.",
      },
      {
        title: "No demand visibility across branches",
        description:
          "One branch starves while another holds slow stock, because transfers are reactive and demand signals are not posted.",
      },
      {
        title: "Slow quotation cycles",
        description:
          "Dealers wait while someone manually checks stock, price lists, and fitment notes scattered across tools.",
      },
      {
        title: "Branch drift on price and policy",
        description:
          "Each location improvises discounts and credit posture because there is no single enforced commercial spine.",
      },
      {
        title: "Pick accuracy without scan discipline",
        description:
          "Bench memory replaces scan gates; wrong-part shipments erode trust faster than margin can absorb.",
      },
      {
        title: "Collections living outside the system",
        description:
          "Aging and follow-ups sit in personal phones, so cash risk is invisible until it is painful.",
      },
      {
        title: "GST and returns complexity on high line counts",
        description:
          "Credits and returns multiply lines; without clean linkage to original dispatch, recon becomes a project.",
      },
    ],
    workflow: [
      {
        stage: "Lead and enquiry",
        before: "WhatsApp-only threads with no durable history tied to parts fitment.",
        after: "CRM captures enquiry with part history so the next quote starts from facts, not memory.",
      },
      {
        stage: "Quotation",
        before: "Manual lookup across branch sheets and phone calls to the store.",
        after: "Live availability and price rules in the quoting flow so turnaround is bounded by policy, not chaos.",
      },
      {
        stage: "Pick and dispatch",
        before: "Memory pick and handwritten gate notes.",
        after: "Scan-backed pick and pack with mismatch checks before the carton leaves.",
      },
      {
        stage: "Invoicing",
        before: "Late billing keyed from paper slips.",
        after: "GST-aware invoice lines generated from the dispatch record the warehouse closed.",
      },
      {
        stage: "Receivables",
        before: "Random follow-up cadence depending on who is available.",
        after: "Aging-driven tasks tied to the customer ledger so collections stay operational, not personal.",
      },
    ],
    relevantModules: ["crm", "inventory", "wms", "finance", "analytics"],
    moduleRelevance: {
      crm: "Dealer relationships, quote history, and fitment notes in one row, no more losing context between wins.",
      inventory: "Normalize SKUs, show branch on-hand, and reserve stock when a quote becomes an order.",
      wms: "Dense rack operations with scan gates that reduce wrong-part exits at the bench.",
      finance: "Receivables, limits, and GST lines tied to posted sales and returns, not parallel ledgers.",
      analytics: "Slow movers, branch skew, and margin pressure visible from posted transactions.",
    },
    modulePlaybooks: [
      {
        id: "command-center",
        title: "Command Center",
        href: "/modules/analytics",
        body: "Parts trading leadership needs visibility into quote backlog, pick errors, branch skew, and overdue receivables without waiting for a monthly pack. Command Center reads posted CRM, inventory, dispatch, and finance activity so you can intervene when the pattern is forming, not after the quarter already absorbed the damage. The point is operational signal density: what is stuck, what is drifting, and what is about to breach a rule you already decided matters.",
      },
      {
        id: "operations",
        title: "Operations",
        href: "/modules/wms",
        body: "Operations for parts traders is the bench-and-gate reality: pick accuracy, pack verification, and dispatch evidence. Zoveto issues tasks from posted availability and closes them with scans so “almost right” does not become a credit note. That is how you reduce wrong-part incidents without pretending you can eliminate human judgment, you give humans a system that catches slips before they leave the building.",
      },
      {
        id: "inventory",
        title: "Inventory",
        href: "/modules/inventory",
        body: "Spare parts inventory is a catalog problem and a movement problem at the same time. Zoveto keeps branch balances honest through GRN, transfers, reservations, and dispatch postings so a quote is not a phone call to the warehouse. When supersession and pack-size rules exist, they belong in the same system that issues picks, otherwise the warehouse becomes the catalog, and scale breaks.",
      },
      {
        id: "crm",
        title: "CRM",
        href: "/modules/crm",
        body: "CRM is where demand first becomes structured: enquiries, dealer tiers, follow-ups, and quote-to-order conversion. Zoveto keeps that thread continuous with stock checks and pricing rules so sales stops being a separate universe from fulfillment. Faster quotation cycles come from fewer round trips, not from yelling louder at the back office.",
      },
      {
        id: "finance",
        title: "Finance",
        href: "/modules/finance",
        body: "Parts businesses live on tight working capital. Finance in Zoveto is built to enforce credit posture at save time and to tie GST invoices and credit notes to operational reality. When returns happen, they link back to dispatch context so reconciliation is tracing, not a forensic rebuild of what shipped three weeks ago.",
      },
    ],
    systemFlowSteps: [
      { title: "Enquiry captured with part context", detail: "Fitment notes and customer history start as structured data, not lost chat." },
      { title: "Quote with live stock and price rules", detail: "Availability and commercial rules come from the same system that will fulfill the order." },
      { title: "Order confirmation reserves stock", detail: "Reservation reduces double-selling the same physical line across channels." },
      { title: "Warehouse pick with scan checks", detail: "Mismatch gates prevent silent wrong-part shipments." },
      { title: "Dispatch closes operational record", detail: "Handoff evidence posts once; customer service and finance read the same closure." },
      { title: "Invoice from dispatch", detail: "GST lines inherit quantities and values from posted execution." },
      { title: "Collections tasks from aging", detail: "Follow-ups become a system cadence tied to the ledger, not individual habit." },
    ],
    outcomes: [
      "Tighter quote-to-ship behavior when stock and rules live next to the quoting workflow",
      "Lower wrong-part exposure when scan discipline is part of the default path",
      "Cleaner receivables operations when aging and tasks are tied to posted invoices",
      "Better branch control when transfers and pricing policy are enforced centrally",
    ],
    proofPoints: [
      "A working modular system, ERP, WMS, and CRM connected by design, not duct-taped integrations.",
      "Built for high-line-count trading realities: GST, returns, and branch operations included.",
      "Not a slide-deck OS, measured by whether daily posting actually happens.",
    ],
    homepageFeatures: [
      "SKU and branch discipline",
      "Faster dealer quotes",
      "Scan-first picking",
      "Credit and GST alignment",
    ],
    directAnswer:
      "Spare parts trading dies when dense SKUs, branch rules, and dealer WhatsApp promises diverge from bin truth.\nZoveto is a Company Operating System for quotes, picks, dispatch proof, and dues on one chain, so hero clerks are not your architecture.",
    faqs: SPARE_PARTS_PHASE1_FAQS.map((f) => ({ q: f.question, a: f.answer })),
  },
  {
    slug: "warehousing",
    name: "Warehousing",
    h1IndustryPhrase: "warehousing",
    icon: Warehouse,
    headline: "Bins, waves, gate, and dispatch without spreadsheet recon",
    heroSub:
      "Warehousing breaks when you lack zone-level tracking, when picking stays inefficient because tasks are not sequenced, and when dispatch errors slip through because pack-out lacks verification. Zoveto is built for scan-first inwarding, directed putaway, wave-friendly picking, and dispatch closure that finance can invoice from, inside one operating record shared with inventory and order teams.",
    metaTitle: "Warehousing ERP Software | Zoveto",
    metaDescription:
      "Run your entire warehousing operations on one system. Inventory, orders, dispatch, and finance in one platform.",
    painPoints: [
      {
        title: "No zone-level tracking",
        description:
          "You know total on-hand but not where pallets actually live, so pick paths are long and new hires take weeks to become productive.",
      },
      {
        title: "Picking inefficiencies",
        description:
          "Waves and cutoffs are not operational objects, so the floor improvises and dock windows get missed.",
      },
      {
        title: "Dispatch errors at pack-out",
        description:
          "Wrong carton exits when verification is eyeball-based; credits and returns eat margin and trust.",
      },
      {
        title: "Gate backlog and slow inwarding",
        description:
          "Trucks queue while GRNs are retyped; the morning is lost before picking even starts.",
      },
      {
        title: "Inventory true-ups that hide problems",
        description:
          "Nightly adjustments mask leakage; root causes never become repeatable fixes.",
      },
      {
        title: "Disconnected billing from dock reality",
        description:
          "Finance invoices from a different version of what shipped, creating mismatch and delay.",
      },
      {
        title: "RTO and returns handling without clean restock paths",
        description:
          "Returns land as chaos: unclear QC disposition, unclear bin putaway, unclear credit linkage.",
      },
    ],
    workflow: [
      {
        stage: "Vehicle and gate",
        before: "Paper registers and retyped vehicle details.",
        after: "Structured gate entry tied to expected ASN and PO bundle for faster dock starts.",
      },
      {
        stage: "Unload and GRN",
        before: "Clipboards and delayed posting that makes stock “appear” tomorrow.",
        after: "Live GRN posting so available-to-pick updates as counts are confirmed.",
      },
      {
        stage: "Putaway",
        before: "Picker chooses bins from habit.",
        after: "Directed bin from rule set so fast movers land where the plan expects them.",
      },
      {
        stage: "Pick and pack",
        before: "Sheet picks and pack-out by memory.",
        after: "Handheld pathing with scan checks before seal and label.",
      },
      {
        stage: "Dispatch handoff",
        before: "Label eyeballing and disputed proof when something goes wrong.",
        after: "Final scan match and posted dispatch closure tied to carrier context.",
      },
    ],
    relevantModules: ["wms", "inventory", "finance", "analytics", "crm"],
    moduleRelevance: {
      wms: "Putaway, pick, pack, gate, and dispatch as first-class tasks, not a PDF SOP.",
      inventory: "Bin-level stock and movements that finance and customer service can trust.",
      finance: "Invoices and credit notes aligned to posted dispatch and returns.",
      analytics: "Units per hour, dock turns, and error classes from posted work, not anecdote.",
      crm: "Customer promise dates and exceptions visible next to operational queues when service gets involved.",
    },
    modulePlaybooks: [
      {
        id: "command-center",
        title: "Command Center",
        href: "/modules/analytics",
        body: "Warehouse leadership needs to see dock pressure, pick productivity, backlog age, and exception volume in one place. Command Center reads posted WMS and inventory events so the morning meeting is about decisions, not about reconciling three tabs. When something is red, it should be red because a rule was breached in data, not because someone’s gut says the floor “feels busy.”",
      },
      {
        id: "operations",
        title: "Operations",
        href: "/modules/wms",
        body: "Operations in warehousing is the full execution chain: inwarding tasks, putaway directives, replenishment, wave release, pick pathing, pack verification, and gate closure. Zoveto WMS is designed so tasks are issued, consumed, and audited, so picking efficiency improves because work is sequenced and visible, not because you hired a louder supervisor. Dispatch errors drop when pack-out becomes a checkpoint, not a hope.",
      },
      {
        id: "inventory",
        title: "Inventory",
        href: "/modules/inventory",
        body: "Zone-level tracking is inventory done honestly: bins, pallets, statuses, and reservations that reflect what the floor actually did. Zoveto ties inventory postings to scans and task completions so “system stock” is not a parallel universe from physical stock. That is the foundation for better fulfillment predictability and fewer emergency corrections.",
      },
      {
        id: "crm",
        title: "CRM",
        href: "/modules/crm",
        body: "Even pure warehousing touches customers when promises slip or exceptions need authorization. CRM keeps customer communication and commitments adjacent to operational status so service does not invent a story that contradicts the dock. The goal is fewer circular calls: everyone reads the same dispatch and return thread.",
      },
      {
        id: "finance",
        title: "Finance",
        href: "/modules/finance",
        body: "Finance cares that dispatch is defensible: quantities, tax context, and credit treatment tied to what actually left the gate. Zoveto finance inherits posted dispatch and return events so billing is not a second project after the truck pulled out. That reduces operational delay at month end because the ledger story is already aligned with warehouse truth.",
      },
    ],
    systemFlowSteps: [
      { title: "Inbound expected and gate booked", detail: "Dock planning starts from structured arrival, not ad hoc queues." },
      { title: "GRN posts as counts confirm", detail: "Stock becomes available for allocation on posted evidence, not tomorrow’s sheet." },
      { title: "Directed putaway to zone and bin", detail: "Fast movers land in planned locations to shorten pick paths." },
      { title: "Order allocation creates pick tasks", detail: "Waves and priorities become executable work objects." },
      { title: "Pick path and scan verification", detail: "Mismatch gates reduce wrong-carton exits before seal." },
      { title: "Dispatch closure and carrier context", detail: "One record becomes the customer and finance anchor." },
      { title: "Invoice and tracking from same closure", detail: "No re-keying a second “truth” for billing and customer updates." },
    ],
    outcomes: [
      "Reduced operational delays when inwarding, picking, and dispatch share one task spine",
      "Faster processing cycles when waves and cutoffs are operational objects, not tribal knowledge",
      "Improved inventory accuracy at bin level through scan-backed movements",
      "Better visibility across warehouse, sales, and finance when dispatch closure is posted once",
    ],
    proofPoints: [
      "Not a concept, a deployed modular architecture for warehouse execution tied to ERP inventory and finance.",
      "Workflow-first WMS thinking: tasks, scans, and exceptions, not a pretty map with no enforcement.",
      "Designed for operating load: GST, returns, multi-site, and noisy dock realities.",
    ],
    homepageFeatures: [
      "Zone and bin discipline",
      "Wave picking and cutoffs",
      "Gate and GRN speed",
      "Dispatch-to-invoice chain",
    ],
    directAnswer:
      "Warehouses fail when bins, waves, and gate proof do not post to the same stock ledger finance uses.\nZoveto is a Company Operating System for scan-first inwarding, directed tasks, and dispatch closure that billing inherits, without spreadsheet recon.",
    faqs: [
      {
        q: "What warehouse KPIs should Zoveto improve first?",
        a: "Mis-pick rate, dock-to-invoice time, and variance size after cycle counts, if those are flat, fix process and master data before blaming hardware.",
      },
      {
        q: "How does Zoveto support wave picking and cutoffs?",
        a: "Waves and cutoffs become operational objects your floor runs against posted demand, not tribal knowledge in a supervisor’s notebook alone.",
      },
      {
        q: "Can contract staff get limited access?",
        a: "Role-based access is part of disciplined ops, define who can move bins, post GRN, or close dispatch so audits stay explainable.",
      },
      {
        q: "What about 3PL or multi-site hubs?",
        a: "Map ownership per site and how transfers post in discovery. Zoveto targets SMB complexity; exotic 3PL contracts may still need partner-specific design.",
      },
      {
        q: "How does dispatch tie to GST invoices?",
        a: "Closure quantities should drive invoice lines with traceable links for returns, reducing Friday-night reconciliation between gate reality and vouchers.",
      },
    ],
  },
  {
    // TODO: confirm if sample-to-order lead times, site-measurement quotes, lot/slab tracking, or breakage handling should be named as pain points. None are claimed as Zoveto capabilities on this page.
    slug: "stone-marble-tiles",
    name: "Stone, marble and tiles",
    h1IndustryPhrase: "stone, marble, granite, and tiles trading",
    icon: BrickWall,
    headline: "Follow-ups, dues, and stock without WhatsApp as the ledger",
    heroSub:
      "Dimension-stone dealers, tile distributors, and quarry-to-retail traders share the same operating gap: the contractor or dealer conversation lives on WhatsApp, the overdue rupee lives on a salesperson’s phone, and Tally only sees the bill after someone retypes it. Zoveto gives you a stone sales desk: My Day for today’s calls, lead pools, accounts, opportunities with open and overdue counts per salesperson, a lot catalogue to sell from, campaigns and collections, all with WhatsApp. Tally, Busy, or Marg can stay the books, and optional call logging connects your telephony.",
    metaTitle: "Stone Trading ERP Software | Zoveto",
    metaDescription:
      "Run your entire stone, marble, granite, and tiles trading operations on one system. Inventory, orders, dispatch, and finance in one platform.",
    painPoints: [
      {
        title: "Follow-ups trapped on WhatsApp",
        description:
          "Dealer, contractor, and architect threads never become a durable record. The next quote starts from memory, and Tally has no idea a promise was made.",
      },
      {
        title: "Overdue rupees living on personal phones",
        description:
          "Someone already “followed up” in chat. Aging is not a shared queue, so collections cadence depends on who is in office, not on the ledger.",
      },
      {
        title: "Sales quotes stock nobody can see",
        description:
          "Showroom, godown, and Tally disagree. The team confirms availability by calling the yard, then discovers the line was already promised elsewhere.",
      },
      {
        title: "Owner is the only person who knows the promises",
        description:
          "If you are not in the WhatsApp group, you cannot see what was committed, to whom, or when it was supposed to ship. The business pauses when you are travelling.",
      },
      {
        title: "Dispatch happened, Tally billed later",
        description:
          "Material leaves. The invoice is keyed days later from a note or a forwarded photo. Customer service and accounts argue about what actually moved.",
      },
      {
        title: "Credit posture is an argument, not a rule",
        description:
          "Sales wants to release the next load. Finance has a different aging picture. Holds happen too late, or they block a good account because nobody shares one view.",
      },
      {
        title: "Leads go cold in one salesperson’s list",
        description:
          "Architect and contractor leads sit with whoever took the call. When that person is busy or leaves, nobody else can see which leads are waiting.",
      },
      {
        title: "Godown and showroom are two different businesses",
        description:
          "Transfers are phone calls. One location starves while another sits on slow stock, because there is no posted move the next salesperson can trust.",
      },
    ],
    workflow: [
      {
        stage: "Enquiry and follow-up",
        before: "WhatsApp-only threads with no durable history tied to the customer or the items they asked for.",
        after: "CRM captures the enquiry and the next follow-up so the promise is visible next to the account, not only on one phone.",
      },
      {
        stage: "Today’s calls",
        before: "Each salesperson keeps their own list; the owner asks in the group who called whom.",
        after: "My Day lists today’s calls and follow-ups, lead pools hold unassigned leads, and managers see open and overdue opportunities per salesperson.",
      },
      {
        stage: "Quote against available stock",
        before: "A call to the yard, a guess from last week’s sheet, then a verbal confirm that Tally never sees.",
        after: "Live on-hand and reservations in the quoting flow so sales does not sell what the godown already promised.",
      },
      {
        stage: "Order and credit check",
        before: "Load goes out because the salesperson said the party is “good for it.”",
        after: "Limits and overdue posture are visible at confirmation, so exceptions are explicit instead of accidental.",
      },
      {
        stage: "Dispatch and invoice",
        before: "Gate notes and delayed billing keyed into Tally from a forwarded photo.",
        after: "Dispatch closure becomes the billing anchor. Tally remains the books; the operational record is no longer a second handwritten version.",
      },
      {
        stage: "Collections",
        before: "Random reminders depending on who remembers the chat.",
        after: "Aging-driven tasks tied to the customer so follow-ups stay a system cadence, including the rupees already promised on WhatsApp.",
      },
    ],
    relevantModules: ["crm", "inventory", "finance", "analytics", "wms"],
    moduleRelevance: {
      crm: "Dealer and contractor follow-ups sit next to order history so WhatsApp promises are not the only memory of the account.",
      inventory: "Showroom and godown on-hand, reservations, and posted transfers so a quote is not a phone call to the yard.",
      wms: "Pick and dispatch execution from posted availability, so what left the gate matches what finance will bill.",
      finance: "Collections tasks, credit posture, and GST invoices tied to posted dispatch rather than a parallel phone ledger.",
      analytics: "Stuck follow-ups, overdue rupees, and stock that is not moving, read from posted work, not a Friday spreadsheet pack.",
    },
    modulePlaybooks: [
      {
        id: "command-center",
        title: "Command Center",
        href: "/modules/analytics",
        body: "Stone and tiles leadership needs to see which dealer follow-ups went quiet, which invoices are overdue, and which godown lines sales is still quoting as available. Command Center reads posted CRM, inventory, dispatch, and collections activity so you can intervene while the thread is still warm, not after the contractor has already bought elsewhere. Because it sits on the same operational record your team already captured, it is not a second dashboard you have to reconcile with Tally at month end. Tally stays the books. This view is the follow-up and cash risk you cannot see in a voucher list.",
      },
      {
        id: "operations",
        title: "Operations",
        href: "/modules/wms",
        body: "Operations here is the path from a confirmed order to material leaving the yard: allocation, pick, gate evidence, and a dispatch record customer service can read. Zoveto issues that work from posted availability so “someone said it went” is no longer the status. You do not need a different product for stone versus tiles. You need the same execution queue other trading businesses run, pointed at this trade’s daily load. That is how dispatch and billing stop being two stories without asking you to throw Tally out.",
      },
      {
        id: "inventory",
        title: "Inventory",
        href: "/modules/inventory",
        body: "Inventory for this trade is the stock picture sales quoted from: showroom, godown, in-transfer, reserved against an order. Zoveto posts those movements when they happen so a salesperson is not calling the yard to learn whether a line is actually there. This page does not claim lot, slab, or piece-level tracking. What it does claim is the same on-hand, reservation, and transfer discipline the rest of Zoveto already runs, so Tally and the floor are not two different counts by Thursday.",
      },
      {
        id: "crm",
        title: "CRM",
        href: "/modules/crm",
        body: "CRM is where a WhatsApp enquiry becomes a follow-up you can still see next week. Zoveto keeps dealer, contractor, and repeat-buyer threads next to quotes and orders so the next person who picks up the account is not reconstructing the story from a personal chat. Faster quotation cycles come from fewer round trips to the yard and fewer “I thought you would follow up.” The wedge is visibility of promises on top of Tally, not a second set of books.",
      },
      {
        id: "finance",
        title: "Finance",
        href: "/modules/finance",
        body: "Finance for stone and tiles traders is credit at order time, GST invoices from what actually dispatched, and collections that are not a private WhatsApp habit. Zoveto ties overdue tasks to the customer ledger so the rupees the team already promised to collect are a queue, not a rumour. Statutory books can stay in Tally, Busy, or Marg. The operating gap is the follow-up and the aging that never made it into those books until it was already painful.",
      },
    ],
    systemFlowSteps: [
      {
        title: "Enquiry captured off WhatsApp",
        detail: "The contractor or dealer request becomes a CRM record with the items they asked for, not only a chat screenshot.",
      },
      {
        title: "Quote against posted on-hand",
        detail: "Availability and price rules come from the same inventory the yard will pick from, not last week’s sheet.",
      },
      {
        title: "Order confirmation reserves stock",
        detail: "Reservation reduces double-promising the same physical line across salespeople and locations.",
      },
      {
        title: "Dispatch closes the operational record",
        detail: "What left the gate is posted once. Customer service and finance read the same closure.",
      },
      {
        title: "Invoice from dispatch, books still in Tally",
        detail: "Billing inherits quantities from posted execution. Tally, Busy, or Marg remain the statutory ledger you already trust.",
      },
      {
        title: "Collections tasks from aging",
        detail: "Follow-ups for overdue rupees become a system cadence tied to the customer, including promises already made on WhatsApp.",
      },
    ],
    outcomes: [
      "Fewer lost follow-ups when dealer and contractor threads sit in CRM instead of one person’s phone",
      "Cleaner collections cadence when overdue rupees are a shared queue, not a private WhatsApp habit",
      "Quotes that match godown reality because on-hand and reservations post before sales confirms",
      "Less owner dependency when promises, stock, and dues are visible without sitting in every group chat",
    ],
    proofPoints: [
      "A stone sales desk in the product: My Day, leads, lead pools, accounts, opportunities, lot catalogue, campaigns, insights and reports.",
      "A stone-only company gets the desk it needs, without unrelated modules such as export or POS crowding the menu.",
      "The same CRM, collections, and inventory spine other Zoveto industry pages describe, written for stone, marble, granite, and tiles traders rather than as a new vertical product.",
      "Tally, Busy, or Marg stay the books. Zoveto is the follow-up and overdue-rupee layer those books never see in time.",
      "No fabricated trader counts or rupee savings. Fit is judged on whether daily posting of enquiries, stock, dispatch, and dues actually happens.",
    ],
    homepageFeatures: [
      "WhatsApp follow-ups in CRM",
      "Collections on overdue rupees",
      "Godown stock sales can quote",
      "Tally stays the books",
    ],
    directAnswer:
      "Stone, marble, granite, and tiles trades stall when dealer follow-ups and overdue rupees live on WhatsApp while Tally only sees the bill later.\nZoveto is a Company Operating System for CRM, collections, and inventory on one chain, so the yard and the books stop being two stories, without replacing Tally.",
    faqs: [
      {
        q: "Does Zoveto replace Tally for stone and tiles traders?",
        a: "No. Tally, Busy, or Marg can stay the statutory books. Zoveto is the WhatsApp-first follow-up, collections, and inventory layer those books do not give you: the promise, the overdue rupee, and the stock sales already quoted.",
      },
      {
        q: "Do you track individual slabs, lots, or site-measurement quotes?",
        a: "Those mechanics are not claimed on this page. What ships today is the same CRM, collections, and inventory model as other Zoveto trading verticals: follow-ups, on-hand, reservations, dispatch, and dues. If you need slab-level or site-measure workflows, bring that to a demo rather than assuming it from this landing.",
      },
      {
        q: "Who is this page for inside the stone trade?",
        a: "Dimension-stone dealers, tile distributors, and quarry-to-retail traders who already run Tally (or Busy/Marg) and still run sales and collections on WhatsApp. It is one general trade page, not a quarry-only or tiles-only product.",
      },
      {
        q: "How does collections work if the team already chased the party on WhatsApp?",
        a: "Aging-driven tasks sit on the customer, so “we followed up” is a system cadence you can see, not a claim on one phone. The rupee still posts in your books. The gap Zoveto closes is visibility and ownership of the chase.",
      },
      {
        q: "What is on the stone sales desk?",
        a: "My Day for today’s calls, leads and lead pools, accounts, opportunities with open and overdue counts per salesperson, a lot catalogue to sell from, campaigns, insights and reports. The lot catalogue is a sales catalogue, not slab-by-slab warehouse tracking.",
      },
      {
        q: "Can calls be logged automatically?",
        a: "Optionally. Zoveto can connect Acefone for call logging against the lead or account. Other dialers are not claimed; ask about yours in the demo.",
      },
      {
        q: "How should a stone trader evaluate fit?",
        a: "Bring a real WhatsApp thread, a stuck overdue, and how you currently confirm godown stock. If those three cannot sit on one record without replacing Tally, this is the wrong shape. If they can, book a demo with your locations and item list.",
      },
    ],
  },
  {
    slug: "cosmetics-fmcg",
    name: "Cosmetics and FMCG manufacturing",
    h1IndustryPhrase: "cosmetics and FMCG manufacturing",
    icon: FlaskConical,
    headline: "Formula, sample, BOM, batch, and invoice on one record",
    heroSub:
      "If your formula lives in a sheet, sample feedback lives on WhatsApp, and batch cost lives in someone’s head, you are quoting margin you cannot defend. Zoveto keeps brand, formula, sample, order, packaging BOM, production, finished-goods SKU, dispatch, and GST invoice on one operating record, so a contract manufacturer or in-house brand can see what was approved, what was built, and what it cost without rebuilding the story at month end.",
    metaTitle: "Cosmetics & FMCG Manufacturing ERP Software | Zoveto",
    metaDescription:
      "Cosmetics and FMCG manufacturing ERP: formulas, samples, stability, artwork and packaging BOM on one system. Inventory, orders, dispatch, and finance included.",
    painPoints: [
      { title: "Formula versions live in spreadsheets", description: "The approved formula, the trial the chemist tweaked, and the version production used drift apart. Nobody can say with confidence which one the last batch followed." },
      { title: "No batch cost until after the quote", description: "Ingredient cost, density, and packaging are worked out after the brand has already been quoted. Margin is discovered, not planned." },
      { title: "Artwork changes without a maker-checker", description: "A label file is replaced the night before a run. Production prints what was in the folder, not what the brand approved." },
      { title: "Stability studies float free of the formula", description: "Stability results sit in a separate file, so nobody can open a formula and see which study was run against it." },
      { title: "Packaging BOM picks are guesswork", description: "Bottles, caps, cartons, and labels are counted by memory. A line stops because a component was never reserved for the order." },
      { title: "Shortages that never become a purchase", description: "Planning spots a raw material gap, but it stays a comment in a sheet. Purchasing hears about it when the line is already waiting." },
      { title: "Brands and customers are two different lists", description: "The brand you make for and the customer you invoice are not linked, so reorders, samples, and dues are traced by hand." },
    ],
    workflow: [
      { stage: "Brand brief and sample", before: "Sample requests and feedback scattered across WhatsApp, email, and a lab notebook.", after: "Samples and NPD work sit on the brand record, and reuse only approved formulas when you choose to reuse one." },
      { stage: "Formula approval", before: "Several sheet versions with no clear owner of the approved one.", after: "A formula master with ingredient cost, unit, and density, so the approved version is the one orders and BOMs read from." },
      { stage: "Order and BOM", before: "Sales order and packaging BOM typed separately, often twice.", after: "Direct orders build the sales order and BOM together, with duplicate-click protection so the same order is not created twice." },
      { stage: "Planning and purchase", before: "Shortages noticed on the floor, then chased by phone.", after: "Planning shortage rows open a purchase request linked to the right stock item, so the gap becomes a tracked purchase." },
      { stage: "Production to invoice", before: "Finished goods, dispatch, and GST invoice reconciled by hand after the truck leaves.", after: "Finished-goods SKUs, dispatch, and the GST invoice post from the same record production closed." },
    ],
    relevantModules: ["inventory", "procurement", "wms", "finance", "crm"],
    moduleRelevance: {
      inventory: "Ingredient and packaging stock linked to formulas and BOMs, so on-hand is what production will actually consume.",
      procurement: "Planning shortages open purchase requests tied to the exact stock item, with supplier follow-up on the same record.",
      wms: "Finished goods picked and dispatched from posted stock, so what left the plant matches what finance will bill.",
      finance: "GST invoices from posted dispatch, with cost built from approved formulas instead of a post-quote estimate.",
      crm: "Brands linked to the customers you invoice, with samples, orders, and dues visible on one account.",
    },
    modulePlaybooks: [
      { id: "formula", title: "Formula and ingredient master", href: "/modules/inventory", body: "Formulas are the source of truth for everything downstream. Zoveto keeps an ingredient master with unit, cost, and density, and a formula master where only approved formulas are used on reuse paths. When a sample or order reuses a formula, it reads the approved version rather than whichever sheet was opened last. That is what makes batch cost defensible at the quoting stage instead of a surprise after the batch is filled." },
      { id: "npd", title: "Samples, NPD, and stability", href: "/modules/crm", body: "Sample and new product development work sits on the brand, so feedback and revisions are not lost in chat. Stability studies are linked to the formula under test, so anyone opening a formula can see which studies exist for it. This page does not claim every regulatory dossier template out of the box; it claims that samples, formulas, and stability records share one record instead of three folders." },
      { id: "artwork", title: "Artwork with maker-checker", href: "/product", body: "Artwork moves through stages with a maker-checker step, so a label or carton file cannot be silently replaced before a run. Production prints the version that was approved, and the approval trail stays on the record. For contract manufacturers handling many brands, this is the difference between a reprint and a clean run." },
      { id: "planning", title: "PPIC, packaging BOM and planning", href: "/ppic-software", body: "Every order runs through a nine-stage PPIC tracker, from planning, purchase and material testing to production, filling, packaging, finished goods and dispatch, with an owner and SLA on each stage. Packaging BOMs list the bottles, caps, cartons, and labels an order needs, and in-house finished-goods SKUs can be created from the same flow. When planning finds a shortage, the row opens a purchase request linked to the correct stock item, so purchasing works from the same gap planning saw. Shortages stop being a comment in a sheet and become a purchase you can track to receipt." },
      { id: "dispatch-finance", title: "Dispatch, invoice, and reports", href: "/modules/finance", body: "Finished goods dispatch from posted stock, and the GST invoice inherits what actually left the plant. FMCG reports export as CSV when an auditor or brand owner asks, built from posted records rather than a spreadsheet rebuilt for the meeting. Bring one live formula and packaging pack to a demo and walk it from brief to invoice." },
    ],
    systemFlowSteps: [
      { title: "Brand and brief captured", detail: "The brand is linked to the customer you invoice, so samples, orders, and dues sit on one account." },
      { title: "Sample built from an approved formula", detail: "Reuse paths read only approved formulas, with ingredient cost and density on the record." },
      { title: "Stability and artwork approved", detail: "Stability studies link to the formula; artwork passes a maker-checker stage before production." },
      { title: "Order builds the BOM", detail: "A direct order creates the sales order and packaging BOM together, protected against duplicate submission." },
      { title: "Shortage opens a purchase", detail: "Planning shortage rows raise a purchase request linked to the right stock item." },
      { title: "Production to finished goods", detail: "Finished-goods SKUs post from the run, so stock is what was actually made." },
      { title: "Dispatch and GST invoice", detail: "Dispatch closes the operational record and the invoice inherits posted quantities." },
    ],
    outcomes: [
      "Quotes built on approved formula cost instead of a post-batch estimate",
      "Fewer reprints when artwork cannot change without a checked approval",
      "Shortages that turn into tracked purchase requests instead of floor-side phone calls",
      "One brand-to-invoice record for contract manufacturing and in-house brands",
    ],
    proofPoints: [
      "Formulas, ingredients, packaging BOM, samples, stability, artwork maker-checker, and planning shortage to purchase request are live in the product today.",
      "No fabricated client counts, compliance certifications, or rupee savings. Fit is judged on your own formula and packaging pack in a demo.",
      "Regulatory dossier templates are not claimed out of the box. The claim is one operating record from brief to invoice.",
    ],
    homepageFeatures: ["Approved formula master", "Samples and stability", "Artwork maker-checker", "Shortage to purchase request"],
    directAnswer:
      "Cosmetics and FMCG manufacturers lose margin when formulas, samples, artwork, and batch cost live in separate sheets and chats.\nZoveto keeps brand, formula, sample, BOM, production, dispatch, and GST invoice on one operating record.",
    faqs: [
      { q: "Is Zoveto suitable for contract cosmetics manufacturers?", a: "Yes, that is the main fit: teams making products for several brands who need approved formulas, samples, packaging BOMs, and invoices linked per brand. In-house brands and FMCG plants with the same brief-to-invoice chain also fit." },
      { q: "Can we keep formula versions under control?", a: "Formulas live in a formula master with ingredient cost, unit, and density. Reuse paths for samples and orders read only approved formulas, so production does not pick up an unapproved trial by accident." },
      { q: "Does Zoveto handle stability studies and artwork approval?", a: "Stability studies are linked to the formula under test, and artwork moves through stages with a maker-checker step. Both sit on the same record as the formula and the order." },
      { q: "Does Zoveto include regulatory dossier templates?", a: "Not out of the box. Zoveto keeps the operating record that regulatory work draws on: formulas, batches, stability, and artwork approvals. Bring your dossier requirements to a demo so fit is checked against your actual filings." },
      { q: "What happens when planning finds a raw material shortage?", a: "The shortage row can open a purchase request linked to the correct stock item, so purchasing works from the same gap planning saw instead of a forwarded message." },
      { q: "How should a cosmetics manufacturer evaluate Zoveto?", a: "Bring one live formula and its packaging pack to a demo. Walk it from brand brief to sample, order, BOM, production, dispatch, and GST invoice on your own data." },
    ],
  },
];
