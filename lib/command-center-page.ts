/**
 * Copy for /command-center (Dec 2026 content pass).
 * The FAQ is rendered visibly on the page and reused for FAQPage JSON-LD on the same route.
 * Facts only from lib/seo-landings.ts (Zovi), lib/faq-hub.ts, lib/modules.ts and the WMS/inventory landings.
 */

export type CommandCenterSection = { h2: string; paragraphs: string[]; bullets?: string[] };

export const COMMAND_CENTER_GUIDE: CommandCenterSection[] = [
  {
    h2: "A morning with Command Center",
    paragraphs: [
      "Most owners of distribution and manufacturing businesses in India start the day the same way: a few calls to the godown, a scroll through WhatsApp groups, and a request to accounts for yesterday's collections. Command Center replaces that round of calls with one screen that already knows the answers, because it reads the records your team posted while they worked.",
    ],
    bullets: [
      "At the hour the owner picks, Zovi sends the Daily Hustle List on WhatsApp: dues to collect, orders that are stuck, customers who have gone quiet, late purchase orders, cold leads, stock at risk and sales below cost.",
      "On the web, the Owner view shows the same items as an attention queue: approvals waiting, cash risk and recent agent work with evidence attached.",
      "Each row opens the underlying order, invoice, purchase order or stock record, so the owner acts on the source rather than on a screenshot.",
      "Work is handed off from the same place: on WhatsApp, \"Ask Rahul to dispatch order SO-1042 by 5 pm today\" becomes a task in Zoveto Tasks after the owner replies YES.",
      "The next morning, impact is measured from the same records, for example whether the overdue payment actually arrived.",
    ],
  },
  {
    h2: "What each role sees",
    paragraphs: [
      "The desk switches between Owner, Sales, Warehouse and Finance. The Warehouse view is where dispatches held at the gate show up (a line without a cost or HSN code is held before it can produce a wrong GST invoice), along with count variances and pending picks. Sales sees stuck orders and follow-ups that are due. Finance sees overdue receivables and the leak alerts that matter to cash: below-cost sales, large discounts, credit given to customers who are already overdue, and stock write-offs, checked every fifteen minutes.",
      "On WhatsApp, Zovi limits each person to what their role may see, so a regional manager does not receive the owner's cash position.",
    ],
  },
  {
    h2: "Where the numbers come from",
    paragraphs: [
      "Command Center does not keep a second model of the business. Stock comes from the inventory and warehouse ledger that every receipt, pick and dispatch posts to. Orders and quotes come from Sales & CRM. Receivables, payables and cash come from the finance ledger, the same one that GST invoices, e-invoices and e-way bills are prepared from. Behind the owner screen, the Intelligence module adds KPI dashboards, saved ratios, branch and plant comparisons, and drilldowns from a chart to the voucher that moved the number.",
      "AI reads the question and writes the explanation, but figures come from SQL over posted records. A written summary that would introduce a figure that is not in the records is rejected. The client ROI board follows the same rule: recovered revenue, cost saved, time saved and leads processed are attributed from executed work, not model estimates.",
    ],
  },
  {
    h2: "How it differs from Tally dashboards and WhatsApp report apps",
    paragraphs: [
      "Reporting add-ons that read accounting data are useful for a summary of what was billed yesterday. They see a transaction only after someone has entered it, and they cannot reach the warehouse, the sales pipeline or the task list, so the owner still has to call someone to act on what the report shows.",
      "Command Center sits on the system where orders, picks, dispatches and invoices actually happen. That is why it can show an order that is stuck before it is invoiced, a dispatch held for a missing HSN code, or a quote that sold below cost, and why the next step (a payment reminder, a supplier chaser, a task for the godown) is sent from the same screen after the owner confirms it.",
    ],
  },
  {
    h2: "Who it is for, and who it isn't",
    paragraphs: [
      "It is for owners, directors and managers of distributors, traders, stockists and manufacturers where several people touch every order, stock sits in more than one place, and the owner wants to steer daily rather than after the month-end pack. It suits businesses that already run on WhatsApp, because Zovi brings the same queue into that chat from the company's own WhatsApp Business number.",
      "It is not the right tool if your operations run in another system and you only want charts over its exports; Command Center reads Zoveto's own posted records. It is also not a CRM pipeline board: CRM Pipeline is one jump from this desk, but the desk itself covers warehouse, finance and the owner view.",
    ],
  },
];

export const COMMAND_CENTER_FAQS: { q: string; a: string }[] = [
  {
    q: "What is Zoveto Command Center?",
    a: "It is the owner's daily screen in Zoveto: an attention queue of approvals, cash risk, stuck orders and stock exceptions, built from the same posted records as inventory, sales and finance, with role views for Sales, Warehouse and Finance.",
  },
  {
    q: "Do I need WhatsApp to use it?",
    a: "No. Command Center works on the web. Zovi on WhatsApp is the same queue on your phone; it needs a WhatsApp Business Cloud API number, and messages outside the 24-hour window use Meta-approved templates.",
  },
  {
    q: "Does the AI make up numbers?",
    a: "No. Figures come from SQL over posted records. AI writes the explanation, and a summary that would introduce a figure not present in the records is rejected.",
  },
  {
    q: "Can each manager see only their own area?",
    a: "Yes. The desk has Owner, Sales, Warehouse and Finance views, and on WhatsApp Zovi limits each person to what their role may see.",
  },
  {
    q: "Can Command Center take action, or does it only report?",
    a: "It can act after a person confirms. Payment reminders, quote follow-ups, supplier chasers and team tasks are sent or created only after you reply YES, and actions can be reversed where the workflow allows.",
  },
  {
    q: "How can we see it on our own data?",
    a: "Book a founder-led walkthrough with your SKUs, order stages and roles. Qualified teams get a 15-day free trial on the plan they choose; there is no free tier.",
  },
];

export const COMMAND_CENTER_RELATED: { href: string; label: string }[] = [
  { href: "/whatsapp", label: "Zovi: the AI on WhatsApp" },
  { href: "/modules/analytics", label: "Intelligence module: KPIs and drilldowns" },
  { href: "/warehouse-management-system-india", label: "Warehouse management system" },
  { href: "/inventory-management-software-india", label: "Inventory management software" },
  { href: "/crm-software-india", label: "B2B CRM software" },
  { href: "/operational-proof/inventory-chaos", label: "Fixing stock mismatch in the godown" },
];
