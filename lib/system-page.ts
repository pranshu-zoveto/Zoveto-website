/**
 * Copy for /system below the scroll story. Facts come from lib/modules.ts and the landing registries.
 * FAQ copy is rendered visibly and reused for FAQPage JSON-LD on the same route.
 */
export type SystemOrderStep = { title: string; body: string; href: string; module: string };

export const SYSTEM_ORDER_STEPS: readonly SystemOrderStep[] = [
  {
    title: "The enquiry becomes a lead",
    body: "A buyer sends a requirement on WhatsApp, email or a call. It enters one sales pipeline with an owner and a next follow-up date.",
    href: "/modules/crm",
    module: "Sales CRM",
  },
  {
    title: "The quote reads real stock and real rates",
    body: "Rates come from the price master. Free stock is the same quantity the warehouse sees, after what other orders have already reserved.",
    href: "/modules/crm",
    module: "Sales CRM",
  },
  {
    title: "The order reserves the goods",
    body: "The quote converts to a sales order without retyping. Units are held at a specific warehouse, and the customer's credit limit and overdue balance are visible before anyone confirms.",
    href: "/modules/inventory",
    module: "Inventory",
  },
  {
    title: "A shortage starts a purchase, not a phone call",
    body: "If an item falls below its reorder point, Zoveto raises a purchase request or a transfer from another site. The purchase order goes through approval, goods are received against it, and the supplier bill is matched to both. In a factory, the BOM draws raw material from the same stock.",
    href: "/modules/procurement",
    module: "Procurement",
  },
  {
    title: "The godown picks, packs and dispatches",
    body: "The floor team works from pick lists and scans. A line with no cost or no HSN code is held at the dispatch gate, because it would have produced a wrong invoice.",
    href: "/modules/wms",
    module: "Warehouse",
  },
  {
    title: "The GST invoice bills what shipped",
    body: "If 80 of 100 cartons left, the invoice is for 80 and the rest stays open on the order. Where a GSP is configured, the e-invoice and e-way bill are prepared from the same dispatch.",
    href: "/modules/finance",
    module: "Finance",
  },
  {
    title: "The ledger updates without a second entry",
    body: "The invoice posts to the books, stock value moves, and the customer's balance goes up. GSTR-1 and GSTR-3B packs are built from these posted entries for your CA to file.",
    href: "/modules/finance",
    module: "Finance",
  },
  {
    title: "The owner sees what is stuck",
    body: "An overdue payment, a delayed order or a sale below cost appears in Command Center, and in the morning list Zovi sends on WhatsApp. Each item opens the record behind it.",
    href: "/command-center",
    module: "Command Center",
  },
] as const;

export const SYSTEM_TEAM_VIEWS = [
  { team: "Sales", sees: "Order status, free stock, customer dues", stops: "Calling the godown before every quote" },
  { team: "Warehouse", sees: "What to pick, from which location, for which order", stops: "Working from a forwarded photo" },
  { team: "Purchase", sees: "Items below reorder point and late supplier orders", stops: "Buying from last month's sheet" },
  { team: "Accounts", sees: "Invoices, receipts and bills already posted", stops: "Typing the day's dispatches again at night" },
  { team: "Owner", sees: "Cash, dues and exceptions, with the record behind each", stops: "Asking three people for one number" },
] as const;

export const SYSTEM_BOUNDARIES = [
  "It does not file GST returns on the portal. It prepares the packs; you or your CA file them.",
  "It does not sync both ways with Tally. There is a one-way XML export, so your CA can open the books there.",
  "It does not replace your customs agent. Import and export shipments are tracked, and the agent still does the clearance.",
  "It does not let AI post money on its own. Figures come from posted records, and actions wait for a person to confirm.",
  "It does not fix wrong opening stock. Item masters and a counted opening balance have to be right first.",
] as const;

export const SYSTEM_FAQS = [
  {
    q: "How is this different from connecting Tally, a CRM and a stock app?",
    a: "Connected apps each keep their own copy of the customer, the item and the order, and an integration tries to keep the copies equal. In Zoveto there is one copy. A dispatch changes stock, the invoice and the customer balance because all three read the same record.",
  },
  {
    q: "Do we have to start with every module?",
    a: "No. Most teams should start with one loop, such as order to dispatch at one godown, and add purchase, finance or HR once the first loop runs cleanly.",
  },
  {
    q: "Can different staff see different things?",
    a: "Yes. Access is role-based, so a picker, a salesperson and an accountant work on the same order but see the screens their role allows.",
  },
  {
    q: "What happens to Tally after we move?",
    a: "Zoveto is a standalone Company Operating System, including the books. Past years can stay in Tally as a read-only archive, and a one-way XML export can open the books for a CA who still works there.",
  },
  {
    q: "Is Zoveto an ERP or a company operating system?",
    a: "It does the work of an ERP: stock, purchase, sales, finance and HR. We call it a company operating system because CRM, warehouse work and the owner's daily list run on the same record too.",
  },
] as const;
