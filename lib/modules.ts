// lib/modules.ts
import { Module } from "@/types";
import { Package, Users, Warehouse, Calculator, Fingerprint, PieChart, ShoppingCart, Globe, Wrench, Ship, Store, LifeBuoy, Hammer, Megaphone, LucideIcon } from "lucide-react";

export interface ModuleWithIcon extends Module {
  icon: LucideIcon;
}

export const modules: ModuleWithIcon[] = [
  {
    slug: "inventory",
    name: "Inventory Intelligence",
    icon: Package,
    tagline: "Every SKU traced from GRN to dispatch.",
    metaTitle: "Inventory Module: Stock, Batches & Reorders | Zoveto",
    metaDescription:
      "Inventory across warehouses with reorder alerts, barcode and QR scanning, batch and expiry tracking, and stock movements tied to one operating record.",
    problem:
      "Excel and WhatsApp hide true on-hand stock. Stores and warehouses disagree. Stockouts and dead stock pile up while margin leaks.",
    howItWorks: [
      { step: "Centralize", description: "Stores and hubs write to one stock ledger." },
      { step: "Scan", description: "Barcode inwarding cuts typing mistakes at the dock." },
      { step: "Automate", description: "Low-stock rules fire off past demand, not gut feel." },
      { step: "Audit", description: "Cycle counts sync digitally so audits finish faster." },
    ],
    keyFeatures: [
      { title: "Multi-location sync", description: "See on-hand and in-transit by site without a merge sheet." },
      { title: "Aging analytics", description: "Flag slow movers before they tie up cash." },
      { title: "Batch and expiry", description: "Pick by FEFO so expiry write-offs drop." },
      { title: "Automated GRN", description: "Raise GRN from approved POs in one click." },
      { title: "BOM link", description: "Manufacturing BOM pulls raw usage straight from stock." },
    ],
    integrations: ["wms", "finance", "analytics"],
    metrics: [
      { label: "Stock ledger", value: "One record" },
      { label: "Dated stock", value: "FEFO picks" },
      { label: "Counting", value: "Cycle counts" },
    ],
    targetRoles: ["Operations Manager", "Warehouse Head", "CFO"],
  },
  {
    slug: "crm",
    name: "Sales Command Centre",
    icon: Users,
    tagline: "Leads, quotes, and orders on one timeline.",
    metaTitle: "Sales CRM Module: Lead to Order to Invoice | Zoveto",
    metaDescription:
      "Zoveto's sales CRM: inquiries and RFQs, a sales control tower, pricing with rate lists and stale-quote checks, quotes that read live free stock, and orders that invoice only what shipped.",
    problem:
      "Leads live in chats and sheets. Follow-ups slip. Quotes take days because stock and price checks are manual, and partial dispatches get invoiced in full.",
    howItWorks: [
      { step: "Capture", description: "Inquiries, RFQs, WhatsApp and email land in one pipeline and work queue." },
      { step: "Follow up", description: "Tasks, calls and meetings sit on the account timeline, due dates included." },
      { step: "Quote", description: "Rates come from the price master, and free stock is the quantity the warehouse shows." },
      { step: "Convert", description: "Quote to order to delivery to invoice to collection, on the same customer record." },
    ],
    keyFeatures: [
      { title: "Sales control tower", description: "The manager's home for the sales book: pipeline, targets, territories and team performance by reporting line." },
      { title: "Quote to order", description: "Free stock on a quotation reads the same available quantity the warehouse shows. Converting reuses the linked customer instead of creating a duplicate." },
      { title: "Pricing OS", description: "Price master, rate lists, stale quotes, bulk revision, profitability, win rate and quote losses." },
      { title: "Invoice what shipped", description: "When dispatch is required, the tax invoice defaults to the quantity delivered and not yet invoiced, so a partial dispatch does not invoice the whole order." },
      { title: "Field sales for distributors", description: "Beat plans, My Day, field visits and van day close, for distribution businesses." },
    ],
    integrations: ["inventory", "finance", "analytics"],
    metrics: [
      { label: "Quote to order", value: "Same record" },
      { label: "Free stock on quotes", value: "Live" },
      { label: "Follow-ups", value: "On the timeline" },
    ],
    targetRoles: ["Sales Director", "Managing Director", "Regional Manager"],
  },
  {
    slug: "wms",
    name: "Warehouse Management System",
    icon: Warehouse,
    tagline: "Scan-first picking and packing you can audit.",
    metaTitle: "WMS Module: Bins, Picking & Dispatch | Zoveto",
    metaDescription:
      "Zoveto's warehouse module: receive, QC, put away, pick, pack, dispatch and count, with a cost and HSN check before dispatch and barcode labels from the same stock record the invoice uses.",
    problem:
      "Bins move without system updates. Pickers guess. Dispatch lags and finance learns stock truth too late.",
    howItWorks: [
      { step: "Receive", description: "Inward, receiving exceptions and QC hold before stock is put away." },
      { step: "Put away", description: "Rack and bin locations update with every move." },
      { step: "Pick and pack", description: "Pick lists and scans on the floor screens, not a printed sheet." },
      { step: "Dispatch", description: "A dispatch line carries cost and HSN before it ships." },
    ],
    keyFeatures: [
      { title: "Floor execution", description: "My work, pending tasks, inward, QC, put away, pick, pack and dispatch screens for the physical day." },
      { title: "Dispatch gate", description: "A line without cost or HSN is held before it ships, so the invoice is not wrong later." },
      { title: "Barcode labels", description: "Labels print from the same stock record the quotation and tax invoice read." },
      { title: "Cycle counts and discrepancies", description: "Count sessions, damage records and a system vs ledger view. Planning desks never change stock silently." },
      { title: "More than one warehouse", description: "Transfers, in-transit stock and site-scoped stock and ageing. Replenishment can raise a transfer or a purchase request." },
    ],
    integrations: ["inventory", "logistics", "analytics"],
    metrics: [
      { label: "Receive to dispatch", value: "One flow" },
      { label: "Picks", value: "Scan-backed" },
      { label: "Dispatch gate", value: "Cost + HSN" },
    ],
    targetRoles: ["Warehouse Manager", "Logistics Head", "Managing Director"],
  },
  {
    slug: "finance",
    name: "Finance OS",
    icon: Calculator,
    tagline: "Books, GST and the month close on the posted ledger.",
    metaTitle: "Finance Module: Books, P&L, Balance Sheet & GST | Zoveto",
    metaDescription:
      "Zoveto finance: tax invoices, collections, vendor bills and the cashbook post to one ledger. P&L, balance sheet and cash flow drill back to it, with GSTR packs and a one-way Tally export for your CA.",
    problem:
      "Operations run in one place and the books in another. Owners ask for cash and margin mid-month and wait on exports, re-keying and fixes before anyone trusts the number.",
    howItWorks: [
      { step: "Post", description: "Tax invoices, collections, vendor bills and the cashbook post to one ledger." },
      { step: "Match", description: "Bank lines are reconciled against the ledger, party by party." },
      { step: "Report", description: "P&L, balance sheet and cash flow drill back to the ledgers behind each line." },
      { step: "Prepare", description: "GSTR-1, GSTR-3B and e-way bills come from the same posted invoices." },
    ],
    keyFeatures: [
      { title: "Financial statements", description: "P&L, balance sheet and cash flow from the ledger, with drill-through and a comparison period." },
      { title: "GST packs", description: "Filing-ready GSTR-1 and GSTR-3B, GSTR-2B reconciliation and HSN totals checked against tax." },
      { title: "Month close", description: "Bank reconciliation, period lock and financial-year state against the ledger." },
      { title: "Branch transfers", description: "Invoice an internal transfer for compliance without booking it as revenue." },
      { title: "Tally export", description: "One-way XML export so your CA can open the books in Tally." },
    ],
    integrations: ["crm", "inventory", "hrms", "analytics"],
    metrics: [
      { label: "Statements", value: "From the ledger" },
      { label: "GST", value: "Filing-ready packs" },
      { label: "Tally", value: "One-way export" },
    ],
    targetRoles: ["CFO", "Accountant", "Business Owner"],
  },
  {
    slug: "hrms",
    name: "People & Payroll",
    icon: Fingerprint,
    tagline: "Attendance, statutory deductions, and payslips in one run.",
    metaTitle: "HRMS Module: Attendance, PF, ESI & Payslips | Zoveto",
    metaDescription:
      "Zoveto HRMS connects biometric attendance, shifts, company attendance rules, leave, PF, ESI and TDS calculation, payroll runs and payslips for shop, plant and office teams.",
    problem:
      "Attendance sits in devices or books. Payroll rounds trip through spreadsheets. Statutory errors risk penalties.",
    howItWorks: [
      { step: "Track", description: "Biometric punches and imports land on the attendance desk." },
      { step: "Apply rules", description: "Company rules set late, half day, weekly off and overtime start." },
      { step: "Compute", description: "Salary, PF, ESI and TDS calculate from the payroll run." },
      { step: "Approve", description: "Leave and overtime approvals use the same attendance day payroll pays from." },
    ],
    keyFeatures: [
      { title: "Biometric attendance desk", description: "Who is in, who left, who has not punched, with a review queue for bad punches. Device setup comes first." },
      { title: "Company attendance rules", description: "Hours, late marks, weekly off, full, half and short days, lunch and overtime start." },
      { title: "PF, ESI and TDS", description: "Calculated in the payroll run you approve." },
      { title: "Leave", description: "Apply, approve and leave policy on the same people record." },
      { title: "Scorecards", description: "Tasks and attendance roll into people scorecards for owners." },
    ],
    integrations: ["finance", "analytics"],
    metrics: [
      { label: "Attendance", value: "Biometric desk" },
      { label: "Payroll", value: "From attendance" },
      { label: "Overtime", value: "Policy-based" },
    ],
    targetRoles: ["HR Head", "Admin Manager", "Business Owner"],
  },
  {
    slug: "helpdesk",
    name: "Helpdesk",
    icon: LifeBuoy,
    tagline: "Raise, assign, and close tickets with a visible owner.",
    metaTitle: "Helpdesk Module: Tickets & Support Threads | Zoveto",
    metaDescription:
      "Zoveto's helpdesk module: customer tickets, assignment, SLAs and support threads linked to orders, invoices and customer history.",
    problem:
      "Issues sit in chats and inboxes. Nobody owns them. The same failure repeats because there is no ticket trail.",
    howItWorks: [
      { step: "Raise", description: "Staff log a ticket with category, priority, and context from People or in-app help." },
      { step: "Assign", description: "Ops pick an owner. Unassigned work stays in a dedicated queue." },
      { step: "Track", description: "Status, thread, and first-response due times stay on the ticket." },
      { step: "Close", description: "Resolve or close on the record. Reopen if the issue returns." },
    ],
    keyFeatures: [
      {
        title: "Ticket intake",
        description: "Raise from People or in-app help with subject, category, and priority.",
      },
      {
        title: "Assignment queues",
        description: "Filter open, unassigned, and in-progress work. Assign a named owner.",
      },
      {
        title: "Due clocks",
        description: "Each ticket stores a first-response due time from its priority. Breached and due-soon queues surface overdue work.",
      },
      {
        title: "Thread and timeline",
        description: "Messages, internal notes, status changes, and assignment history stay on the ticket.",
      },
      {
        title: "Internal and platform queues",
        description: "Company IT, HR, facility, and admin tickets sit beside tickets tagged to a module and sent to the Zoveto team.",
      },
    ],
    integrations: ["hrms"],
    metrics: [
      { label: "Ticket ownership", value: "Assigned" },
      { label: "Queue visibility", value: "Central" },
      { label: "Due clocks", value: "Tracked" },
    ],
    targetRoles: ["IT Admin", "HR Head", "Operations Manager"],
  },
  {
    slug: "analytics",
    name: "Business Intelligence Layer",
    icon: PieChart,
    tagline: "KPIs drilled down to the voucher that moved the number.",
    metaTitle: "Intelligence Module: KPIs, Alerts & Drilldowns | Zoveto",
    metaDescription:
      "Zoveto's intelligence module: KPI dashboards, drilldowns to source records, and alerts for low stock, stalled leads and overdue collections.",
    problem:
      "Leaders open five tools and still export to Excel. No one trusts one version of revenue or stock value.",
    howItWorks: [
      { step: "Extract", description: "Pull facts from each live module nightly or hourly." },
      { step: "Process", description: "Roll up to KPIs your leadership team already names." },
      { step: "Visualize", description: "Charts flag variance versus plan." },
      { step: "Prompt", description: "Email or WhatsApp digests on a fixed cadence." },
    ],
    keyFeatures: [
      { title: "Cross-module view", description: "Sales, stock, and cash on one canvas." },
      { title: "KPI builder", description: "Save ratios that match how you judge the business." },
      { title: "Alerts", description: "Notify when stock or cash crosses a band you set." },
      { title: "Multi-unit compare", description: "Stack branches or plants side by side." },
      { title: "Drill to source", description: "Click a bar and open the underlying voucher." },
    ],
    integrations: ["all"],
    metrics: [
      { label: "Coverage", value: "All modules" },
      { label: "Report cadence", value: "Daily" },
      { label: "Decision basis", value: "Posted data" },
    ],
    targetRoles: ["MD", "CEO", "CFO", "Founders"],
  },
  {
    slug: "procurement",
    name: "Procurement",
    icon: ShoppingCart,
    tagline: "Purchase requests, vendors, approvals, and incoming material in one flow.",
    metaTitle: "Procurement Software: POs, Vendors & GRN | Zoveto",
    metaDescription:
      "Zoveto Procurement connects purchase requests, vendor follow-ups, approvals, GRN, bills, and inventory so buying decisions stay tied to live business needs.",
    problem:
      "Purchase indents live in WhatsApp. Vendor quotes sit in email. Material hits the dock before a PO exists, so GRN, stock, and the purchase bill never match.",
    howItWorks: [
      { step: "Request", description: "Low-stock rules raise a PR from the same reorder point inventory already uses." },
      { step: "Approve", description: "Spend over a set amount routes to the owner before a vendor PO can go out." },
      { step: "Order", description: "Released POs carry item, rate, tax, and promised date against the vendor." },
      { step: "Receive", description: "GRN posts only against the PO line, then the bill waits on that receipt." },
    ],
    keyFeatures: [
      { title: "Purchase requests", description: "Raise a PR from a reorder alert or a shop-floor indent, not a chat screenshot." },
      { title: "Vendor comparison", description: "Line up quote rate, lead time, and payment terms on the same SKU before you pick." },
      { title: "Approval workflows", description: "Route by amount or category so a stores refill does not wait on the same desk as plant capex." },
      { title: "PO to GRN tracking", description: "See short receipts and overdue lines against the PO before stores issue stock." },
      { title: "Purchase bill handoff", description: "3-way match PO, GRN, and bill so finance does not pay on a vendor PDF alone." },
    ],
    integrations: ["inventory", "finance", "wms"],
    metrics: [
      { label: "Purchase leakage caught", value: "Earlier" },
      { label: "Approvals", value: "Every PO" },
      { label: "Vendor follow-up", value: "On record" },
    ],
    targetRoles: ["Procurement Head", "Operations Manager", "CFO"],
  },
  {
    slug: "export",
    name: "Export Operations",
    icon: Globe,
    tagline: "Export orders, documents, dispatch stages, and customer communication tracked together.",
    metaTitle: "Export Management Software for India | Zoveto",
    metaDescription:
      "Export orders, shipping documents and dispatch tracking for Indian exporters, connected to inventory, invoicing and finance in Zoveto.",
    problem:
      "Commercial invoice, packing list, and shipping bill live in email. Packing happens from a spreadsheet. The buyer asks for status and nobody can say if the container left.",
    howItWorks: [
      { step: "Sell", description: "The export sales desk takes the buyer's order on the same customer and order record as domestic sales." },
      { step: "Document", description: "Commercial invoice, packing list, proforma and related packs are prepared per shipment." },
      { step: "Execute", description: "The execution queue and exceptions list show what is blocking each shipment." },
      { step: "Settle", description: "Freight, cost and remittance stay on the shipment that finance posts from." },
    ],
    keyFeatures: [
      { title: "Export control tower", description: "Every shipment's stage in one view, with an exceptions list for what is stuck." },
      { title: "Documents", description: "Commercial invoice, packing list, proforma and related export packs from the order." },
      { title: "Corridor guides", description: "Notes for each destination lane your team ships to, kept beside the shipment." },
      { title: "Cost and remittance", description: "Freight rates, shipment cost and remittance against the export invoice." },
      { title: "Partners", description: "Forwarders, CHAs and other partners on record. Zoveto does not replace your customs agent." },
    ],
    integrations: ["crm", "inventory", "finance"],
    metrics: [
      { label: "Document readiness", value: "Tracked" },
      { label: "Dispatch visibility", value: "Live" },
      { label: "Follow-ups", value: "On record" },
    ],
    targetRoles: ["Export Manager", "Operations Head", "Finance Controller"],
  },
  {
    slug: "import",
    name: "Import Operations",
    icon: Ship,
    tagline: "Import shipments, customs gates, duty posting, and supplier communication tracked together.",
    metaTitle: "Import Management: Shipments, Customs & Duty | Zoveto",
    metaDescription:
      "Track import shipments, customs clearance and duty in Zoveto, with landed cost flowing into inventory valuation and finance.",
    problem:
      "Bill of entry, duty challan, and CHA updates live in email. The container is at the port and finance still does not have a landed cost.",
    howItWorks: [
      { step: "Capture", description: "An approved import-lane PO opens a shipment with supplier, HS, and corridor so buying does not retype the inbound job." },
      { step: "Prepare", description: "Assign document, license, and screening tasks so a missing permit blocks stage advance on purpose." },
      { step: "Clear", description: "CHA, bill of entry, freight, and duty confirmation stay on the same workspace tabs." },
      { step: "Close", description: "Duty confirm posts to the ledger. Landed cost and open exceptions stay on that shipment." },
    ],
    keyFeatures: [
      { title: "Import shipment tracker", description: "One row per inbound shipment on the control tower, not a color-coded Excel tab." },
      { title: "Customs and BOE workspace", description: "Record bill of entry and duty breakdown, then confirm payment on the shipment." },
      { title: "CHA registry", description: "Your CHAs on record beside each shipment, not in a WhatsApp group. Zoveto does not replace your customs agent." },
      { title: "License tracker", description: "Attach advance licenses and related permits before clearance, not after the hold." },
      { title: "Finance cockpit", description: "Duty confirmation and landed cost stay on the record finance posts from, with corridor guides and analytics per lane." },
    ],
    integrations: ["procurement", "inventory", "finance"],
    // TODO: replace capability labels with measured results when available
    metrics: [
      { label: "Customs visibility", value: "Live" },
      { label: "Duty confirmation", value: "Tracked" },
      { label: "Exception coverage", value: "On record" },
    ],
    targetRoles: ["Import Manager", "Operations Head", "Finance Controller"],
  },
  {
    slug: "mro",
    name: "MRO",
    icon: Wrench,
    tagline: "Maintenance requests, spares, service schedules, and downtime visible in one place.",
    metaTitle: "MRO Software: Maintenance & Spares | Zoveto",
    metaDescription:
      "Zoveto MRO helps teams track maintenance requests, spare parts, service schedules, downtime, and operational follow-ups without losing work in chats.",
    problem:
      "Breakdowns get reported on WhatsApp. Spares leave the bin with no job number. The line is already down before anyone sees a pattern of repeat failures.",
    howItWorks: [
      { step: "Report", description: "Log the fault with asset, plant location, and urgency before a fitter is sent." },
      { step: "Assign", description: "Put an owner and due time on the job so it cannot sit as an unowned chat." },
      { step: "Consume", description: "Issue the spare against the job so inventory drops with the work order, not later." },
      { step: "Review", description: "Tally downtime hours and repeat tickets on the same asset after close." },
    ],
    keyFeatures: [
      { title: "Maintenance request log", description: "Open a job with asset and urgency instead of a voice note to the supervisor." },
      { title: "Asset and location tracking", description: "Send the fitter to Line 2 / Compressor 3, not the machine that stopped." },
      { title: "Spare parts consumption", description: "Issue SKUs from stores against the job so the bin and the work order agree." },
      { title: "Preventive schedules", description: "Calendar service on run hours or calendar date before the next trip." },
      { title: "Downtime visibility", description: "See lost hours and repeat tickets on the same asset instead of a shift-end story." },
    ],
    integrations: ["inventory", "analytics"],
    metrics: [
      { label: "Maintenance visibility", value: "Central" },
      { label: "Spare traceability", value: "Linked" },
      { label: "Downtime follow-up", value: "Tracked" },
    ],
    targetRoles: ["Plant Manager", "Maintenance Head", "Operations Director"],
  },
  {
    slug: "pos",
    name: "Point of Sale",
    icon: Store,
    tagline: "Counter billing, customer lookup, and queued sales when the line drops.",
    metaTitle: "POS Billing for Trading Counters | Zoveto",
    metaDescription:
      "Counter billing for traders: GST invoices, returns and an offline queue, with sales posting to the same stock and ledger as your warehouse.",
    problem:
      "Counter sales often live in a separate billing tool. Stock, credit, and returns do not match the warehouse, and a dropped connection stalls the queue.",
    howItWorks: [
      { step: "Open", description: "Cashiers open a shift with the register float before the first sale." },
      { step: "Scan", description: "Barcode or SKU lines hit the bill; catalog search covers name lookup." },
      { step: "Tender", description: "Cash, UPI QR, split, credit with a customer, or a manual card reference close the bill." },
      { step: "Post", description: "Online sales post immediately. Offline sales queue and replay when the counter reconnects." },
    ],
    keyFeatures: [
      { title: "Counter billing", description: "Scan or search SKUs, edit qty, hold or suspend a bill, then finalize on the payment rail." },
      { title: "Customer at the counter", description: "Look up by name, phone, or GSTIN, keep walk-in, or create a new customer. Credit tender needs a customer on the bill." },
      { title: "Offline queue", description: "If the connection drops, the sale is queued locally and posts when the register is back online." },
      { title: "Returns with a supervisor", description: "Cashiers cannot process returns. A supervisor looks up a finalized bill and returns selected quantities with a reason." },
      { title: "Register bound to stock", description: "Each register is tied to a warehouse. Insufficient on-hand stock blocks the line instead of selling ghost inventory." },
      { title: "Place of supply", description: "CGST and SGST or IGST is chosen from your GSTIN and the customer's GSTIN or billing state, not hard-coded as intra-state." },
      { title: "Customer advance as a tender", description: "Apply an existing advance balance at the till instead of booking it as fresh income." },
    ],
    integrations: ["inventory", "finance", "crm"],
    metrics: [
      { label: "Offline bills", value: "Queued" },
      { label: "Returns", value: "Supervisor" },
      { label: "Card tender", value: "Manual reference" },
    ],
    targetRoles: ["Counter Staff", "Store Manager", "Owner"],
  },
  {
    slug: "service",
    name: "Service & AMC",
    icon: Hammer,
    tagline: "Repair jobs, AMC and preventive maintenance, with parts issued from your own stock.",
    metaTitle: "Service & AMC Software: Repairs, Jobs & Parts | Zoveto",
    metaDescription:
      "Zoveto Service, an add-on module: repair jobs, technician dispatch, AMC and preventive maintenance, warranty claims and parts issued from the warehouse, invoiced on one record.",
    problem:
      "Service calls come in by phone, technicians report on WhatsApp, AMC renewals live in one person's memory, and spares leave the store without a job number.",
    howItWorks: [
      { step: "Book", description: "Open a job with the customer, the machine or device, and the fault reported." },
      { step: "Dispatch", description: "Assign a technician from the dispatch board; they work from technician mobile or the bay kiosk." },
      { step: "Fix", description: "Issue parts from the warehouse against the job, and close installation checklists on the record." },
      { step: "Bill", description: "Raise the tax invoice from the job, with AMC and warranty applied where they cover it." },
    ],
    keyFeatures: [
      { title: "Jobs and dispatch", description: "Job cards, a dispatch board and fleet map, technician mobile and a bay kiosk for walk-in repairs." },
      { title: "AMC and preventive maintenance", description: "Contracts, packages, a PM calendar and reminders so visits are planned before the customer calls." },
      { title: "Machines and devices", description: "The installed base per customer, installation checklists and failure analytics on repeat faults." },
      { title: "Warranty claims", description: "Claims raised and tracked against the machine and the job that found the fault." },
      { title: "Parts from your stock", description: "Spares and consumables issued from a store against the job, visible to finance, not a separate stores book." },
    ],
    integrations: ["inventory", "crm", "finance"],
    metrics: [
      { label: "Jobs", value: "With an owner" },
      { label: "AMC visits", value: "Calendar-led" },
      { label: "Parts", value: "From stock" },
    ],
    targetRoles: ["Service Manager", "Owner", "Accounts"],
  },
  {
    slug: "marketing",
    name: "Marketing Studio",
    icon: Megaphone,
    tagline: "Content calendar, social and ad connections, and an approval desk before anything goes out.",
    metaTitle: "Marketing Studio: Content, Ads & Approvals | Zoveto",
    metaDescription:
      "Zoveto Marketing Studio, an add-on module: a content planner, social and ad account connections, outreach campaigns and an approval desk. Drafts are proposed; a person approves.",
    problem:
      "Posts, ads and campaigns run from separate apps. Nobody signs off before something goes live, and leads from ads never reach the sales pipeline.",
    howItWorks: [
      { step: "Plan", description: "Mission control and the content planner keep campaigns, posts and dates in one calendar." },
      { step: "Draft", description: "Assisted drafts start from your brand memory and research. The creative studio takes evidence in; it is not an image generator." },
      { step: "Approve", description: "A person approves every post, message and campaign before it is published or sent." },
      { step: "Measure", description: "Growth views read the connected ad accounts and Zoveto orders, not a model's guess." },
    ],
    keyFeatures: [
      { title: "Content planner", description: "Mission control, a content calendar and brand memory for the team that posts." },
      { title: "Social and ad connections", description: "Connect the social and ad accounts you already use, including Google Ads campaigns." },
      { title: "Approval desk", description: "Drafts are proposed. Nothing publishes or sends until a person approves it." },
      { title: "Ad leads into sales", description: "Leads from connected ad campaigns land in the CRM pipeline with their source." },
      { title: "Research, SEO and experiments", description: "A research hub, SEO workspace and experiments beside the campaigns they inform." },
    ],
    integrations: ["crm", "analytics"],
    metrics: [
      { label: "Publishing", value: "Person-approved" },
      { label: "Numbers", value: "From your accounts" },
      { label: "Ad leads", value: "Into the CRM" },
    ],
    targetRoles: ["Marketing Lead", "Owner", "Sales Head"],
  },
];
