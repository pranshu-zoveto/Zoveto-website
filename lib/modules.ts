// lib/modules.ts
import { Module } from "@/types";
import { Package, Users, Warehouse, Calculator, Fingerprint, PieChart, ShoppingCart, Globe, Wrench, Ship, Store, LifeBuoy, LucideIcon } from "lucide-react";

export interface ModuleWithIcon extends Module {
  icon: LucideIcon;
}

export const modules: ModuleWithIcon[] = [
  {
    slug: "inventory",
    name: "Inventory Intelligence",
    icon: Package,
    tagline: "Every SKU traced from GRN to dispatch.",
    metaTitle: "Inventory Management Software | Stock Ledger, Reorder Alerts, Barcode | Zoveto",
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
      { label: "Dead stock reduction", value: "34%" },
      { label: "Inventory accuracy", value: "99.2%" },
      { label: "Audit speed", value: "3x faster" },
    ],
    targetRoles: ["Operations Manager", "Warehouse Head", "CFO"],
  },
  {
    slug: "crm",
    name: "Sales Command Centre",
    icon: Users,
    tagline: "Leads, quotes, and orders on one timeline.",
    metaTitle: "Sales CRM Software for SMB Operations | Lead, Quote, Order in One Flow | Zoveto",
    metaDescription:
      "Zoveto Sales Command Centre connects leads, follow-ups, quotation builder, order lifecycle, customer history, live inventory, and finance handoffs in one CRM for operations teams.",
    problem:
      "Leads live in chats and sheets. Follow-ups slip. Quotes take days because stock and price checks are manual.",
    howItWorks: [
      { step: "Capture", description: "Web, phone, and partner leads land in one queue." },
      { step: "Prioritize", description: "Rank by value and age so reps call the right name first." },
      { step: "Automate", description: "Approved price lists build PDF quotes in one click." },
      { step: "Convert", description: "Wins post orders to stock and billing automatically." },
    ],
    keyFeatures: [
      { title: "Pipeline view", description: "Stage every deal from first touch to invoice." },
      { title: "WhatsApp logging", description: "File customer replies next to the deal record." },
      { title: "Price lists", description: "Tier and volume rules stop rogue discounts." },
      { title: "Field sales", description: "Geo check-ins and routes for reps on the road." },
      { title: "Direct invoicing", description: "Turn a signed quote into a GST invoice in seconds." },
    ],
    integrations: ["inventory", "finance", "analytics"],
    metrics: [
      { label: "Conversion lift", value: "28%" },
      { label: "Quote speed", value: "60% faster" },
      { label: "Pipeline coverage", value: "100%" },
    ],
    targetRoles: ["Sales Director", "Managing Director", "Regional Manager"],
  },
  {
    slug: "wms",
    name: "Warehouse Management System",
    icon: Warehouse,
    tagline: "Scan-first picking and packing you can audit.",
    metaTitle: "Warehouse Management System | WMS, Bin Tracking, Dispatch | Zoveto",
    metaDescription:
      "Zoveto WMS connects bin tracking, wave picking, scan validation, packing, returns, dispatch, gate logs, inventory, billing, and analytics in one warehouse execution system.",
    problem:
      "Bins move without system updates. Pickers guess. Dispatch lags and finance learns stock truth too late.",
    howItWorks: [
      { step: "Binning", description: "Putaway tasks assign a home bin per SKU." },
      { step: "Picking", description: "Waves batch orders so pickers walk shorter paths." },
      { step: "Packing", description: "Scan checks cut wrong SKU in the box." },
      { step: "Shipping", description: "Carrier events flow back to the customer record." },
    ],
    keyFeatures: [
      { title: "Bin tracking", description: "Shelf and bin IDs stay current after each move." },
      { title: "Wave picking", description: "Group picks to lift units per hour." },
      { title: "Gate entry", description: "Truck logs tie to GRN before stock is released." },
      { title: "Returns", description: "RTO lines reopen stock with reason codes." },
      { title: "Labor view", description: "Picker and packer throughput by shift." },
    ],
    integrations: ["inventory", "logistics", "analytics"],
    metrics: [
      { label: "Dispatch speed", value: "45% faster" },
      { label: "Mis-picks", value: "Near zero" },
      { label: "Bin accuracy", value: "99.9%" },
    ],
    targetRoles: ["Warehouse Manager", "Logistics Head", "Managing Director"],
  },
  {
    slug: "finance",
    name: "Finance OS",
    icon: Calculator,
    tagline: "Operational postings feed the ledger the same day.",
    metaTitle: "Finance OS for SMBs | GST, Ledger, Cash, Reconciliation | Zoveto",
    metaDescription:
      "Zoveto Finance OS connects sales, stock, purchases, receipts, payouts, bank reconciliation, GST, P&L, cash visibility, and compliance workflows in one operating ledger.",
    problem:
      "Tally lags ops. Owners ask for cash and margin mid-month and still wait on exports and fixes.",
    howItWorks: [
      { step: "Post", description: "Sales and purchases write vouchers as they happen." },
      { step: "Reconcile", description: "Bank feeds match to receipts and payouts." },
      { step: "Analyze", description: "Dashboards show margin and cash daily, not only month-end." },
      { step: "File", description: "GSTR packs pull from the same ledger you operate." },
    ],
    keyFeatures: [
      { title: "Operating ledger", description: "One chart for sales, stock, and cash." },
      { title: "Auto reconciliation", description: "Match bank lines to invoices with rules." },
      { title: "P&L pulse", description: "Daily gross margin and overhead view for owners." },
      { title: "GST automation", description: "Tax lines follow invoice types you already use." },
      { title: "Cost centers", description: "Tag spend by branch, project, or team." },
    ],
    integrations: ["crm", "inventory", "hrms", "analytics"],
    metrics: [
      { label: "P&L freshness", value: "Daily" },
      { label: "Month-end close", value: "80% faster" },
      { label: "Compliance posture", value: "Audit ready" },
    ],
    targetRoles: ["CFO", "Accountant", "Business Owner"],
  },
  {
    slug: "hrms",
    name: "People & Payroll",
    icon: Fingerprint,
    tagline: "Attendance, statutory deductions, and payslips in one run.",
    metaTitle: "HRMS and Payroll Software | Attendance, PF, ESI, Payslips | Zoveto",
    metaDescription:
      "Zoveto HRMS connects attendance, shifts, leave, PF, ESI, TDS, payroll runs, payslips, employee self-service, and finance postings for shop and office teams.",
    problem:
      "Attendance sits in devices or books. Payroll rounds trip through spreadsheets. Statutory errors risk penalties.",
    howItWorks: [
      { step: "Track", description: "Face or geo attendance posts to payroll nightly." },
      { step: "Compute", description: "Salary, PF, ESI, and TDS calculate in one engine." },
      { step: "Disburse", description: "Bank upload files match your house format." },
      { step: "Access", description: "Staff pull payslips and leave on mobile." },
    ],
    keyFeatures: [
      { title: "Biometric sync", description: "Hardware punches land in payroll without CSV hacks." },
      { title: "PF and ESI", description: "Rules update with current slabs." },
      { title: "Self-service", description: "Employees download forms and request leave." },
      { title: "Hiring", description: "Candidates and interviews live beside headcount." },
      { title: "Productivity MIS", description: "Compare attendance to output targets." },
    ],
    integrations: ["finance", "analytics"],
    metrics: [
      { label: "Payroll errors", value: "Zero target" },
      { label: "Compliance load", value: "Automated" },
      { label: "Employees on portal", value: "200+" },
    ],
    targetRoles: ["HR Head", "Admin Manager", "Business Owner"],
  },
  {
    slug: "helpdesk",
    name: "Helpdesk",
    icon: LifeBuoy,
    tagline: "Raise, assign, and close tickets with a visible owner.",
    metaTitle: "Helpdesk Software | Tickets, Assignment, Support Threads | Zoveto",
    metaDescription:
      "Zoveto Helpdesk lets teams raise internal tickets, assign an owner, track status and first-response due times, and send platform tickets to Zoveto from the same operating record.",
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
    // TODO: replace capability labels with measured results when available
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
    metaTitle: "Business Intelligence Dashboard for SMBs | ERP KPI Drilldowns | Zoveto",
    metaDescription:
      "Zoveto Business Intelligence Layer gives SMB leaders ERP, CRM, inventory, finance, and HR dashboards with KPI alerts, source drilldowns, and scheduled reporting packs.",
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
    metaTitle: "Procurement Software for Indian SMBs | Purchase Orders, Vendors, Approvals | Zoveto",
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
      { label: "Approval visibility", value: "100%" },
      { label: "Vendor follow-up", value: "On record" },
    ],
    targetRoles: ["Procurement Head", "Operations Manager", "CFO"],
  },
  {
    slug: "export",
    name: "Export Operations",
    icon: Globe,
    tagline: "Export orders, documents, dispatch stages, and customer communication tracked together.",
    metaTitle: "Export Management Software | Export Orders, Documents, Dispatch Tracking | Zoveto",
    metaDescription:
      "Zoveto Export Operations helps Indian exporters track export orders, documentation, dispatch stages, customer updates, and finance handoffs from one operating record.",
    problem:
      "Commercial invoice, packing list, and shipping bill live in email. Packing happens from a spreadsheet. The buyer asks for status and nobody can say if the container left.",
    howItWorks: [
      { step: "Capture", description: "Log the export order with buyer, SKU, destination, and promised date in one row." },
      { step: "Prepare", description: "Assign packing list, invoice, and certificate tasks so a missing COO blocks dispatch on purpose." },
      { step: "Dispatch", description: "Packing, gate out, and carrier handover stay visible on that same order." },
      { step: "Close", description: "Receivables open from posted dispatch evidence, not a forwarded email." },
    ],
    keyFeatures: [
      { title: "Export order tracker", description: "One row per consignment with live stage, not a color-coded Excel tab." },
      { title: "Documentation checklist", description: "Close invoice, packing list, and certificate tasks per shipment before the truck is called." },
      { title: "Dispatch milestone tracking", description: "See packed, gated, and handed to carrier without asking the yard." },
      { title: "Customer communication", description: "Log the buyer update against the order so the next shift does not repeat the call." },
      { title: "Finance handoff", description: "AR follows posted dispatch, so collections are not waiting on a packing photo." },
    ],
    integrations: ["crm", "inventory", "finance"],
    metrics: [
      { label: "Document readiness", value: "Tracked" },
      { label: "Dispatch visibility", value: "Live" },
      { label: "Follow-up coverage", value: "Complete" },
    ],
    targetRoles: ["Export Manager", "Operations Head", "Finance Controller"],
  },
  {
    slug: "import",
    name: "Import Operations",
    icon: Ship,
    tagline: "Import shipments, customs gates, duty posting, and supplier communication tracked together.",
    metaTitle: "Import Management Software | Import Shipments, Customs, Duty Tracking | Zoveto",
    metaDescription:
      "Zoveto Import Operations helps Indian importers track inbound shipments, customs and BOE, duty posting, CHA updates, and finance handoffs from one operating record.",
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
      { title: "CHA and supplier portal", description: "Keep the CHA registry and a token portal next to the shipment, not a WhatsApp group." },
      { title: "License tracker", description: "Attach advance licenses and related permits before clearance, not after the hold." },
      { title: "Finance handoff", description: "Duty confirmation and landed cost stay on the record finance posts from." },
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
    metaTitle: "MRO Software | Maintenance, Spares, Service Scheduling | Zoveto",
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
    metaTitle: "POS Software for Trading Counters | Billing, Returns, Offline Queue | Zoveto",
    metaDescription:
      "Zoveto Point of Sale runs counter billing, barcode or SKU scan, customer lookup, cash and UPI tender, supervisor returns, cashier shifts, and offline bill queueing against warehouse stock.",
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
    ],
    integrations: ["inventory", "finance", "crm"],
    metrics: [
      { label: "Offline bills", value: "Queued" },
      { label: "Returns", value: "Supervisor" },
      { label: "Card tender", value: "Manual reference" },
    ],
    targetRoles: ["Counter Staff", "Store Manager", "Owner"],
  },
];
