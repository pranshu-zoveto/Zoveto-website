/**
 * SEO landing pages - copy and meta only (rendered by App Router pages).
 * Keep titles distinct from /modules/* pages to limit cannibalization.
 */
import { SEO_LANDING_DEPTH } from "@/lib/seo-landing-depth";
import { ICP_LANDINGS } from "@/lib/seo-icp-landings";

export type SeoLandingSection = {
  h2: string;
  paragraphs: string[];
  bullets?: string[];
  /** Render bullets as a numbered list. */
  ordered?: boolean;
  table?: {
    headers: string[];
    rows: string[][];
  };
};

export type SeoLandingFaq = { q: string; a: string };

export type SeoLanding = {
  /** URL pathname, e.g. /warehouse-management-system-india */
  path: string;
  /** Short label for JSON-LD breadcrumbs */
  breadcrumbName: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  /** 2-line quotable answer directly under H1 (AEO). */
  directAnswer: string;
  intro: string;
  sections: SeoLandingSection[];
  faqs: SeoLandingFaq[];
  /** Contextual deep link (module or product overview) */
  deepLink: { href: string; label: string };
  /** Small label above the H1. */
  eyebrow?: string;
  /** Related pages linked at the bottom (internal linking). */
  related?: { href: string; label: string }[];
  /** Optional CTA pair. Defaults to Book a Demo + View pricing. */
  ctas?: {
    primary: { href: string; label: string };
    secondary?: { href: string; label: string };
  };
  /** Extra JSON-LD nodes merged into a @graph with FAQ and breadcrumbs. */
  extraJsonLd?: Record<string, unknown>[];
};

const landings: SeoLanding[] = [
  {
    path: "/vision",
    breadcrumbName: "Zoveto Vision (early access)",
    metaTitle: "Zoveto Vision: camera AI for warehouses and plants | Zoveto",
    metaDescription:
      "Early access: Zoveto Vision turns your warehouse and plant cameras into live status for machines, bays, stock zones and movement, on the same record as Zoveto.",
    h1: "Zoveto Vision: see every warehouse and machine live, from your cameras",
    directAnswer:
      "Zoveto Vision uses the cameras you already have to show live status across warehouses: which machines are running or empty, which bays are full, and where movement is happening.\nIt is in early access: we run pilots with a small number of Indian manufacturers and warehouses before general release.",
    intro:
      "Owners of Indian plants and multi-warehouse businesses usually find out a machine sat empty, or a bay filled up, hours after it happened, from a phone call. Zoveto Vision is our pilot to close that gap: camera feeds become live status that sits next to the stock, orders, and dispatch you already run in Zoveto.",
    sections: [
      {
        h2: "What Vision shows",
        paragraphs: [
          "Picture four machines on a floor. Vision reads the camera view and shows two running and two empty, so a supervisor or owner sees idle capacity while there is still time to load it.",
        ],
        bullets: [
          "Machine status: running, idle, or empty, per machine and per shift.",
          "Warehouse occupancy: which racks, bays, and staging zones are full or free.",
          "Dock and gate activity: when loading starts, stops, or stalls.",
          "Movement across zones: how material and people move between areas, for layout, safety, and bottleneck questions.",
          "Several warehouses and plants in one view, alongside the Zoveto stock and dispatch records for each site.",
        ],
      },
      {
        h2: "How it connects to Zoveto",
        paragraphs: [
          "Vision is not a separate CCTV dashboard. The pilot goal is that a camera event (a machine going idle, a bay filling up) appears next to the work order, stock location, or dispatch it affects, and can raise an exception in Command Center like any other operational signal.",
        ],
      },
      {
        h2: "Early access: what to expect",
        paragraphs: [
          "Vision is a pilot, not general release. We set it up with each pilot customer on their own cameras and sites, agree what should be tracked, and check the results against what actually happened on the floor before anything is relied on.",
          "Pilot pricing and timelines are agreed per site. Tell us how many warehouses, machines, and cameras you have when you apply.",
        ],
      },
      {
        h2: "Tracking people: privacy comes first",
        paragraphs: [
          "Where a pilot includes movement of people, the purpose has to be defined up front, for example safety in a loading zone or finding a bottleneck. Staff must be told, with notices or signage where cameras are used, and footage and movement data should be kept only as long as that purpose needs.",
          "Under India's Digital Personal Data Protection Act, the employer remains responsible for how employee data is used. We agree the scope, access, and retention with each pilot customer before people tracking is switched on.",
        ],
      },
      {
        h2: "What you need for a pilot",
        paragraphs: [
          "IP cameras with a clear view of the machines, bays, or zones you care about, a stable network at each site, and one person on your side who knows the floor. Bring a floor plan and your current camera layout to the first call.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is Zoveto Vision available to all customers today?",
        a: "Not yet. Vision is in early access, and we run pilots with a small number of manufacturers and warehouse operators before general release. Request early access to apply for a pilot.",
      },
      {
        q: "Can Vision tell me which machines are empty right now?",
        a: "That is the core pilot use case: reading camera views of machines and showing which are running and which are idle or empty, so you can act during the shift instead of after it.",
      },
      {
        q: "Do we need new cameras?",
        a: "Often not. Pilots start with your existing IP cameras where the view and image quality are good enough. If a key machine or bay is not covered, we tell you during the site review.",
      },
      {
        q: "Does Vision work across several warehouses?",
        a: "Yes, multi-site is part of the pilot scope. Each warehouse or plant appears in one view, next to its Zoveto stock and dispatch records.",
      },
      {
        q: "Can Vision track employee movement?",
        a: "Pilots can include movement between zones, but only with a defined purpose, notice to staff, and agreed retention. As the employer, you stay responsible for employee data under India's data protection law, so we agree the scope with you first.",
      },
      {
        q: "Where does the video go?",
        a: "Storage, access, and retention are agreed per pilot before setup. Ask for the data flow for your site on the first call; we do not assume one setup fits every customer.",
      },
    ],
    deepLink: { href: "/command-center", label: "See how exceptions reach Command Center" },
  },
  {
    path: "/whatsapp",
    breadcrumbName: "Zovi on WhatsApp",
    eyebrow: "Zovi · AI business assistant on WhatsApp",
    metaTitle: "Zovi: AI business assistant on WhatsApp | Zoveto",
    metaDescription:
      "Zovi is the AI assistant on WhatsApp for business owners: ask about cash, stock and orders, assign tasks to your team, and get a daily plan from your own books.",
    h1: "Meet Zovi: the AI assistant that runs your business on WhatsApp",
    directAnswer:
      "Zovi is Zoveto's AI assistant on WhatsApp for business owners and managers. Ask about cash, stock, orders and dues by text or voice note, assign tasks to your team, and approve actions with one reply.\nEvery morning Zovi sends a Daily Hustle List: a to-do plan built from your posted records, with impact measured from the same records the next day.",
    intro:
      "Most WhatsApp tools for business log chats or send invoices. Zovi turns WhatsApp into a control surface for the people who run the company: owners, directors and managers, in India and around the world. It works like an ERP you can talk to: AI understands the request, transcribes English or Hindi voice notes and writes the explanation, while the figures come from the same posted ledgers, stock and orders the rest of Zoveto uses, never from the model guessing.",
    sections: [
      {
        h2: "Ask the company in chat, confirm before it acts",
        paragraphs: [
          "Link a verified WhatsApp number to a person and a company role. That person can then ask for sales, receivables, stock risk, and open tasks as chat answers or as PDF reports, scoped to what their role is allowed to see.",
          "Anything that changes work, such as creating a task or sending a customer reminder, asks for confirmation first. Owners set their own preferences for report timing, the Daily Hustle List, leak alerts, and good-news messages.",
        ],
        bullets: [
          "Verified number plus role scoping; not every employee can ask for everything.",
          "Reports as chat answers or shareable PDFs.",
          "Confirmation before any action that creates work or sends outreach.",
          "Same numbers as the web Command Center, because they read the same records.",
        ],
      },
      {
        h2: "Assign tasks to your team from WhatsApp",
        paragraphs: [
          "Type GIVE WORK, or just say what needs doing: \"Ask Rahul to dispatch order SO-1042 by 5 pm today.\" Zovi works out the person, the task and the due time, shows it back to you, and creates the task in Zoveto Tasks only after you reply YES.",
          "The task lands on the same Tasks board your team uses on the web and counts towards each person's scorecard. Progress comes back to you in the daily team report on WhatsApp, so you follow up on work without calling around or opening a laptop.",
        ],
        bullets: [
          "Create tasks in plain words, by text or voice note.",
          "Assignee, task and due time confirmed with you before anything is created.",
          "Tasks appear in Zoveto Tasks and on each person's scorecard.",
          "A daily team report on WhatsApp: what got done and what is running late.",
        ],
      },
      {
        h2: "The Daily Hustle List: a morning plan that comes from your books",
        paragraphs: [
          "Every morning at the owner's chosen hour, Zovi sends the Daily Hustle List: a short ranked plan built from posted data: dues to collect, orders that are stuck, customers who have gone quiet, late purchase orders, cold leads, stock at risk, and sales below cost.",
          "The owner replies DONE or SKIP against each item, or taps a button. The next day, impact is measured from the same records, for example whether the overdue payment actually arrived. If a written summary would invent a figure that is not in the records, it is rejected.",
        ],
        bullets: [
          "Rule-based to-dos from live company data, not a static checklist.",
          "Interactive WhatsApp buttons: pick an item, mark done, skip, send, confirm, cancel.",
          "One-tap payment reminders, quote follow-ups, and supplier chasers from the company number after you reply YES.",
          "Monthly sales target pace: set a target and the morning plan shows whether you are behind.",
          "ANALYSIS returns a PDF; IMPACT shows what changed since the plan.",
        ],
      },
      {
        h2: "Leak alerts and good news",
        paragraphs: [
          "Zoveto can check every fifteen minutes for below-cost sales, large discounts, credit given to customers who are already overdue, and stock write-offs, and message the owner when one appears. Owners can also switch on good-news messages for large orders and payments.",
        ],
      },
      {
        h2: "Voice notes, quiet hours, and your own business number",
        paragraphs: [
          "Owners can send Hindi or English voice notes; they are transcribed and handled like typed commands where transcription is enabled on the workspace. When the WhatsApp session has gone cold, Zoveto sends an approved 'update ready' template with a button to open the plan, so the morning message still arrives within Meta's rules.",
          "Messages come from the customer's own WhatsApp Business number, so customer and company data stays on the company's own channel.",
        ],
      },
      {
        h2: "Built for businesses that already run on WhatsApp",
        paragraphs: [
          "Distributors, traders, wholesalers and manufacturers in India and around the world already agree orders, chase payments and brief their teams on WhatsApp. Zovi puts the company's real numbers and its task list into that same chat, so owners can run the business from their phone, whether they are at the plant, on the road or abroad.",
        ],
        bullets: [
          "Owners and directors: cash, dues, sales pace and risks in one message.",
          "Operations managers: stuck orders, dispatch and stock at risk.",
          "Sales heads: quiet customers, cold leads and quote follow-ups.",
        ],
      },
      {
        h2: "What it is not",
        paragraphs: [
          "It is not a general chatbot that answers anything with invented numbers, and it does not post money transactions unattended. Narratives only explain figures that come from SQL over posted records.",
        ],
      },
      {
        h2: "What you need to set it up",
        paragraphs: [
          "A WhatsApp Business Cloud API number with Meta template approval for messages sent outside the 24-hour session window, and the owner phones you want to verify. Voice transcription needs an AI transcription key configured on the workspace. Bring your WhatsApp Business number and one owner phone to the demo.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do we need WhatsApp Business or Meta approval?",
        a: "Yes. Zovi runs on the WhatsApp Business Cloud API, and messages outside the 24-hour session window need Meta-approved templates. It does not work on a personal WhatsApp number out of the box.",
      },
      {
        q: "Can any employee message the system and get company data?",
        a: "No. Access is tied to a verified number and that person's role, so a sales manager cannot pull finance reports their role does not allow.",
      },
      {
        q: "Where do the numbers in WhatsApp replies come from?",
        a: "From the same posted ledgers, stock, and orders the web Command Center uses. Written summaries are checked against those figures, and a summary that invents a number is rejected.",
      },
      {
        q: "Will Zoveto send messages to our customers automatically?",
        a: "Only after the owner confirms. Payment reminders, quote follow-ups, and supplier chasers go out from your company number after you reply YES, using approved templates.",
      },
      {
        q: "Does it understand voice notes in Hindi?",
        a: "Hindi and English voice notes are supported where transcription is enabled on the workspace. They are handled like typed commands.",
      },
      {
        q: "Can I assign tasks to my team from WhatsApp?",
        a: "Yes. Type GIVE WORK or describe the task in your own words, by text or voice note. Zovi shows the assignee, task and due time, and creates it in Zoveto Tasks after you reply YES. Status comes back in the daily team report on WhatsApp.",
      },
      {
        q: "How is Zovi different from ChatGPT or a WhatsApp chatbot?",
        a: "A general chatbot does not know your books, so it guesses. Zovi answers only from your company's posted records in Zoveto, limits each person to what their role may see, and asks before it sends a message or creates work.",
      },
      {
        q: "Does Zovi work outside India?",
        a: "Zovi runs on Meta's WhatsApp Business Cloud API from your own business number, so it can be used wherever that API is available. Replies are in English, and voice notes work in English and Hindi.",
      },
      {
        q: "Is the Daily Hustle List a forecast made up by AI?",
        a: "No. Its to-dos come from rules over posted company data such as receivables, open orders, and stock levels. AI writes the summary and ranks what to explain, and any summary that introduces a figure not in the records is rejected. Impact is re-measured from the same records the next day.",
      },
    ],
    deepLink: { href: "/command-center", label: "See the web Command Center" },
    related: [
      { href: "/command-center", label: "Command Center on the web" },
      { href: "/ai-business-automation-india", label: "AI business automation" },
      { href: "/company-operating-system-india", label: "Company operating system" },
      { href: "/erp-software-distributors-india", label: "ERP for distributors" },
      { href: "/pricing", label: "Pricing and plans" },
      { href: "/implementation", label: "How setup works" },
    ],
  },
  {
    path: "/product/biometric-attendance",
    breadcrumbName: "Biometric attendance",
    eyebrow: "People · Biometric attendance and payroll",
    metaTitle: "Biometric Attendance Software with Payroll | Zoveto",
    metaDescription:
      "Zoveto links biometric punches to people, applies your attendance rules and shifts, and pays from the same attendance day, with a review queue for bad punches.",
    h1: "Biometric attendance that payroll can trust",
    directAnswer:
      "Zoveto takes punches from biometric devices into an attendance desk that shows who is in, who has left and who has not punched, applies your company's hours, late and overtime rules, and pays salary from the same attendance day.\nBad or missing punches go to a review queue instead of silently changing pay.",
    intro:
      "Factories, warehouses and offices in India still copy punches from a device export into a spreadsheet, then argue at month end about late marks, half days and overtime. Zoveto keeps the punch, the rule and the payroll day on one record, so HR fixes exceptions during the month and payroll pays from what was approved.",
    sections: [
      {
        h2: "A day view of who is in",
        paragraphs: [
          "The biometric desk shows today at a glance: who is in, who has left, who has not punched, and days with no leaving punch. HR works from that list instead of scrolling a raw punch log.",
          "Each device ID is linked to a person once, after someone confirms the match, so a punch is never guessed onto the wrong employee.",
        ],
      },
      {
        h2: "Your company's rules, not a default",
        paragraphs: [
          "Set your working hours, late marks, weekly off, full, half and short days, lunch break and when overtime starts. Overtime start is a policy (8 hours by default), and overtime approval uses the same attendance day payroll pays from.",
          "The shift assigned to a person drives their late and early marks, and personal timings can be set where someone works a different pattern.",
        ],
        bullets: [
          "Hours, late, weekly off and full, half or short day",
          "Lunch and overtime start as company policy",
          "Shift per person drives late and early",
        ],
      },
      {
        h2: "Safeguards against bad punches",
        paragraphs: [
          "Old punches that arrive late do not rewrite hand-entered attendance older than a week. A clock that goes silent during working hours raises a review, and an unregistered device on a shared network stays isolated until someone links it.",
        ],
      },
      {
        h2: "From attendance to payroll",
        paragraphs: [
          "Payroll reads the approved attendance month, calculates salary with PF, ESI and TDS from the payroll run, and produces payslips. Staff who do not have a Zoveto login can still be paid once a salary structure exists for them.",
        ],
      },
      {
        h2: "Devices and setup",
        paragraphs: [
          "Zoveto works with devices that push punches to a cloud server, such as eSSL-style devices using the ADMS push method. Setup on your premises comes first, and we confirm your device model in the demo. Not every biometric vendor is supported out of the box.",
        ],
      },
    ],
    faqs: [
      {
        q: "Which biometric devices does Zoveto work with?",
        a: "Devices that can push punches to a cloud server, such as eSSL-style devices using ADMS. Bring your device model to the demo; not every vendor is supported out of the box.",
      },
      {
        q: "What happens when an employee forgets to punch out?",
        a: "The day shows up in the list of days with no leaving punch, so HR can fix it during the month instead of finding it at payroll.",
      },
      {
        q: "Can each company set its own late and overtime rules?",
        a: "Yes. Hours, late marks, weekly off, full, half and short days, lunch and overtime start are company settings, and each person's shift drives their late and early marks.",
      },
      {
        q: "Will a late device sync change attendance we already corrected?",
        a: "No. Old punches do not rewrite hand-entered attendance older than a week, and a silent clock during working hours raises a review.",
      },
      {
        q: "Do staff need a Zoveto login to be paid?",
        a: "No. Staff without a login can be paid once a salary structure exists for them. Payroll calculates PF, ESI and TDS in the run you approve; it does not file them on government portals for you.",
      },
    ],
    deepLink: { href: "/modules/hrms", label: "See HRMS, people and payroll" },
    related: [
      { href: "/modules/hrms", label: "HRMS module" },
      { href: "/hr-payroll-software-india", label: "HR and payroll software" },
      { href: "/industries/manufacturing", label: "Manufacturing" },
      { href: "/pricing", label: "Pricing and plans" },
    ],
  },
  {
    path: "/ppic-software",
    breadcrumbName: "PPIC software",
    eyebrow: "PPIC · Production planning and inventory control",
    metaTitle: "PPIC Software for FMCG & Cosmetics Manufacturers | Zoveto",
    metaDescription:
      "Zoveto PPIC runs every manufacturing order through 9 stages, from planning and purchase to QC, production, filling, packaging and dispatch, on one record.",
    h1: "PPIC software that runs every order from plan to dispatch",
    directAnswer:
      "Zoveto PPIC (production planning and inventory control) gives each manufacturing order one tracker with nine stages: planning, purchase, procurement, material testing, production, filling, packaging, finished goods and dispatch.\nEach stage has an owner, checks and an SLA, and an order only moves on when its checks pass.",
    intro:
      "Most FMCG, cosmetics and personal-care plants in India and around the world still run PPIC on a whiteboard, an Excel planner and a WhatsApp group. The planner promises a date before checking material, purchasing hears about shortages late, QC results live in a folder, and nobody can say where an order actually is. Zoveto puts the whole journey on one order record, so planning, purchase, stores, QC, production and dispatch work from the same numbers and the owner can see every order's stage at a glance.",
    sections: [
      {
        h2: "Nine stages, one order tracker",
        paragraphs: [
          "Every order opens a PPIC tracker. Each stage is its own screen for the person who works it all day, and the order page shows the whole journey in one view. Both read the same record, so there is never a second status to keep in sync.",
        ],
        bullets: [
          "Planning: raw and packaging material checked against the order BOM.",
          "Purchase and procurement: shortages become purchase orders; receipts are checked against documents.",
          "Material testing: QC clears inputs before they reach the line.",
          "Production: pilot and bulk batches, each with its own BOM, RM issue, QC and photos.",
          "Filling and packaging: quantities and packing material posted as the work happens.",
          "Finished goods and dispatch: batch number, Mfg/Exp dates, MRP and cost on every finished batch, then dispatch and GST invoice.",
        ],
      },
      {
        h2: "Plan with material checked, not hoped for",
        paragraphs: [
          "Planning reads the order's formula and packaging BOM and checks raw and packing material against live stock before a date is promised. Shortages raise purchase requests linked to the right stock item, and packaging the client supplies is tracked without being bought again.",
          "Several orders on the same formula can run side by side, and bulk production can be split into batches that each carry their own BOM, so a big order does not have to wait for one giant batch.",
        ],
      },
      {
        h2: "Quality gates, batches and documents built in",
        paragraphs: [
          "Material testing sits between receiving and production, so untested inputs cannot slip onto the line. Every pilot and bulk batch keeps its RM issue, QC results and photos, and finished batches carry batch number, manufacturing and expiry dates, MRP and cost.",
          "Certificates of analysis and MSDS can be generated from your own templates and attached to the stage that needs them, so the paperwork travels with the batch instead of living in a separate folder.",
        ],
      },
      {
        h2: "Owners, SLAs and escalation for every stage",
        paragraphs: [
          "Each stage has an owner and a time limit. A breach escalates no matter which screen anyone is looking at, and a rejected stage needs a reason and goes back to the right step. Stuck and late orders show up for the owner instead of being found at dispatch.",
        ],
        bullets: [
          "Stage owners, checklists and SLAs set per company.",
          "Reject with a reason; the order routes back, nothing is silently skipped.",
          "Every stage change is recorded on the order, with who did it and when.",
        ],
      },
      {
        h2: "Built for cosmetics, personal care and FMCG plants",
        paragraphs: [
          "Zoveto PPIC is built for brand owners and contract (third-party and private-label) manufacturers in cosmetics, personal care and FMCG. It connects to the formula master, samples and stability, artwork approval, inventory, purchase, finance and HR in the same system, so PPIC is not one more tool to reconcile.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is PPIC?",
        a: "PPIC stands for production planning and inventory control: deciding what to make and when, making sure material is available, and tracking each order through production to dispatch. In Zoveto it is one tracker per order with nine stages.",
      },
      {
        q: "Which stages does Zoveto PPIC cover?",
        a: "Planning, purchase, procurement, material testing, production (pilot and bulk), filling, packaging, finished goods and dispatch. Each stage has its own screen, owner, checks and SLA.",
      },
      {
        q: "Does it work for contract or third-party manufacturers?",
        a: "Yes. Orders are linked to the brand and the customer you invoice, client-supplied packaging is tracked without being purchased, and batch documents such as CoA can be generated per batch.",
      },
      {
        q: "Can several orders use the same formula at the same time?",
        a: "Yes. Orders on the same formula run in parallel, and bulk production can be split into several batches, each with its own BOM, material issue and QC.",
      },
      {
        q: "How much does PPIC cost?",
        a: "PPIC is included in the FMCG & Cosmetics plan, which covers everything with unlimited users: ₹45,000 a month (launch price, list ₹50,000) or ₹4,50,000 a year, excluding GST.",
      },
    ],
    deepLink: { href: "/industries/cosmetics-fmcg", label: "See Zoveto for cosmetics and FMCG" },
    related: [
      { href: "/industries/cosmetics-fmcg", label: "Cosmetics & FMCG" },
      { href: "/industries/manufacturing", label: "Manufacturing" },
      { href: "/modules/procurement", label: "Procurement" },
      { href: "/inventory-management-software-india", label: "Inventory software" },
      { href: "/whatsapp", label: "Zovi on WhatsApp" },
      { href: "/pricing", label: "Pricing and plans" },
    ],
  },
  {
    path: "/warehouse-management-system-india",
    breadcrumbName: "Warehouse management",
    metaTitle: "Warehouse management system | Zoveto WMS",
    metaDescription:
      "Warehouse management for Indian distributors and manufacturers: GRN, QC, bins, scan-backed picking, a cost and HSN dispatch check, and godown transfers.",
    h1: "Warehouse management system",
    directAnswer:
      "A warehouse management system (WMS) for an Indian SME should record every physical move (receiving, put away, picking, packing, dispatch and counts) against the same stock record that sales and accounts use.\nZoveto's WMS does this inside one operating system, so a pick changes available stock for sales and a dispatch carries the cost and HSN the GST invoice needs.",
    intro:
      "Most Indian distributors and manufacturers do not have a warehouse problem on paper. They have one at six in the evening, when a truck is waiting, the picker cannot find the bin, and accounts is asking which invoice goes with which carton. This page explains how warehouse work runs in Zoveto, which teams in India it suits, and where it is not the right tool.",
    sections: [
      {
        h2: "What a WMS has to handle in an Indian godown",
        paragraphs: [
          "A typical godown here holds cartons and loose units of the same item, batches with different expiry dates, goods waiting for QC, and stock that has been sold but not yet picked. It is staffed partly by contract labour, often runs more than one location, and every dispatch above the threshold needs an e-way bill before the transporter will move. A WMS earns its keep when the floor record and the books agree without someone reconciling them at night.",
        ],
      },
      {
        h2: "Receiving, QC and put away",
        paragraphs: [
          "Goods are received against the purchase order. Short, excess or damaged quantities are recorded as receiving exceptions at the dock instead of being noted on the delivery challan and forgotten. Stock that needs inspection sits on QC hold and cannot be promised to a customer until it is cleared.",
          "Cleared stock is put away to a rack and bin, and the location updates with every move. The GRN is matched to the purchase order and the supplier bill (a 3-way match) so purchase and accounts are not chasing the godown for proof. Barcode labels print from the same stock record that the quotation and tax invoice read, so a scanned carton is always the item the invoice says it is.",
        ],
      },
      {
        h2: "Picking, packing and the dispatch gate",
        paragraphs: [
          "When a sales order is confirmed it reserves stock at the right warehouse. The floor team works from screens rather than printed sheets: my work, pending tasks, inward, QC, put away, pick, pack and dispatch. Pick lists come from the reserved orders and each pick is confirmed by scan, which is what stops the wrong SKU or the wrong batch going into the box. For goods with expiry, lot tracking with FIFO or FEFO decides which batch is picked first.",
          "Before anything ships, the dispatch gate checks each line. A line without a cost or an HSN code is held, because that is the line that would have produced a wrong GST invoice later. From the shipped quantity, Zoveto prepares the tax invoice, and the e-invoice and e-way bill where a GSP is configured. Goods that come back are received against the original dispatch with a reason, so stock reopens correctly and the customer's history shows what happened.",
        ],
      },
      {
        h2: "Cycle counts, discrepancies and more than one warehouse",
        paragraphs: [
          "Annual wall-to-wall counts find problems months late. Zoveto runs count sessions on a section or a set of SKUs at a time, records damage separately, and shows a system versus ledger view so a variance is investigated rather than quietly adjusted. Planning desks never change stock silently: an adjustment is a recorded event with a person against it.",
          "For businesses with several godowns, branches or a plant store and a finished-goods store, stock is scoped to each site, with transfers, in-transit quantities and ageing per location. When one site runs low, replenishment can raise a transfer from another site or a purchase request, so a branch does not buy what the next godown already holds. In finance, an inter-branch transfer can be invoiced for GST compliance without being booked as revenue.",
        ],
      },
      {
        h2: "How the WMS connects to the rest of Zoveto",
        paragraphs: [
          "A standalone WMS keeps the shelf accurate but leaves sales and accounts working from exports. In Zoveto the warehouse is one surface of the same record:",
        ],
        bullets: [
          "Sales & CRM: quotes and orders check live free stock, so sales stops promising units the godown cannot ship.",
          "Inventory: on-hand, reserved and available quantities by location and batch update with each scan.",
          "Procurement: low-stock rules raise purchase requests, and GRNs close against the purchase order.",
          "Finance: dispatch posts to the ledger, and GSTR packs are prepared from the same posted invoices.",
          "Command Center and Zovi on WhatsApp: held dispatches and count variances surface as exceptions, and owners can ask for today's stock or pending dispatches on WhatsApp.",
        ],
      },
      {
        h2: "Who it is for, and who it isn't",
        paragraphs: [
          "Zoveto's WMS fits distributors, stockists, trading companies and manufacturers whose floor runs on people, scanners and pick lists: a few pickers to several warehouses, hundreds or thousands of SKUs, and dispatches that must match a GST invoice exactly. It suits teams that have outgrown a stock register in Tally or Excel and a WhatsApp group for dispatch updates.",
          "It is not the right tool if you run a single counter with a handful of items (a billing app will do), or if you need software to drive conveyors, sorters or robots, which is the job of a dedicated enterprise WMS or warehouse control system.",
        ],
      },
      {
        h2: "Start with one warehouse",
        paragraphs: [
          "Rollouts go best when they start small. Pick one godown, clean the item masters (units, HSN codes and cost), agree opening stock by bin, and run receive-to-dispatch in Zoveto for a few weeks. Once counts match and the dispatch gate stops holding lines, extend the same standards to the next site. Bring your floor layout and a day's dispatch list to the demo and we will walk through it on screen.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is Zoveto WMS a separate product from the ERP?",
        a: "No. The warehouse module runs on the same record as inventory, sales, procurement and finance, so there is no sync job between a WMS and an ERP and no second stock figure to reconcile.",
      },
      {
        q: "Does it work with barcode scanners and mobile phones?",
        a: "Yes. Barcode and QR scanning for receiving, picking, packing and counts is mobile-ready, and labels print from the same stock record the invoice uses.",
      },
      {
        q: "Can it manage batches and expiry dates?",
        a: "Yes. Lot tracking with FIFO or FEFO picking is built in, which matters for FMCG, cosmetics, food and other dated goods where near-expiry stock should move first.",
      },
      {
        q: "Does Zoveto create the e-way bill at dispatch?",
        a: "Where a GSP is configured, the GST invoice, e-invoice and e-way bill are prepared from the quantity that actually shipped. Zoveto prepares the documents and the GSTR packs; it does not file returns on the GST portal for you.",
      },
      {
        q: "Can we run several godowns or branches?",
        a: "Yes. Stock is scoped per site, with transfers, in-transit quantities and ageing per location, and replenishment can raise a transfer or a purchase request.",
      },
      {
        q: "How can we try it on our own warehouse?",
        a: "Book a founder-led walkthrough with one real day of receiving and dispatch from your godown. Qualified teams get a 15-day free trial on the plan they choose; there is no free tier.",
      },
    ],
    deepLink: { href: "/modules/wms", label: "Explore WMS capabilities" },
  },
  {
    path: "/erp-software-small-business-india",
    breadcrumbName: "ERP for SMB",
    metaTitle: "ERP software for small business | Zoveto",
    metaDescription:
      "ERP software for small businesses: inventory, CRM, finance, and ops on one stack, without duct-taping spreadsheets. Plans, trial, and demo inside.",
    h1: "ERP software for small businesses",
    directAnswer:
      "Small businesses need one execution stack for orders, stock, GST billing, and collections, not another silo next to WhatsApp and Excel.\nZoveto is a Company Operating System built for that daily operating reality.",
    intro:
      "ERP software for Indian SMBs should reduce chaos across inventory, sales, and money, not add another silo. The goal is one place to run the business day-to-day, with GST-aware workflows your team can actually adopt.",
    sections: [
      {
        h2: "What SMB teams need most",
        paragraphs: [
          "Small and mid-sized firms rarely fail for lack of features; they fail when data is fragmented across WhatsApp, Excel, and legacy tools. A practical ERP stack centralizes orders, stock, collections, and reporting so owners get clarity without waiting for month-end merges.",
        ],
      },
      {
        h2: "Buyer's checklist (keep it short)",
        paragraphs: ["Use this as a sanity pass before you sign:"],
        bullets: [
          "Single stock ledger across branches with clear ownership.",
          "CRM-to-order-to-invoice path without retyping.",
          "Role-based access and audit trails, not everyone admin.",
          "Implementation plan tied to your volumes, not a slide deck.",
        ],
      },
      {
        h2: "Pricing and next steps",
        paragraphs: [
          "Transparent plan tiers help you match spend to stage. When you are ready, book a demo; we map your current mess to a phased rollout instead of a big-bang gamble.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is Zoveto only for manufacturing?",
        a: "No. Trading, distribution, and light manufacturing teams use Zoveto when inventory, sales, and finance need to stay aligned. We tailor the conversation to your industry on the call.",
      },
      {
        q: "Can we migrate from Tally or Excel?",
        a: "Yes. Migration scope depends on historical depth and chart structure; we assess fidelity and risk up front so finance signs off with confidence.",
      },
      {
        q: "Do you offer a trial?",
        a: "Paid tiers include a trial window; see current plans on the pricing page or ask on a demo call for eligibility.",
      },
      {
        q: "What is the fastest way to judge fit for an SMB?",
        a: "Bring your highest-frequency workflow, usually quote-to-cash or purchase-to-pay, and we walk the exact screens and postings on a demo. Fit is about execution continuity, not brochure checklists.",
      },
      {
        q: "Does Zoveto replace CRM or sit beside it?",
        a: "For the workflows Zoveto targets, CRM, orders, and billing share the same operating record. If you only need a standalone CRM with no inventory depth, a narrower tool may be enough.",
      },
    ],
    deepLink: { href: "/product", label: "See how the Zoveto OS fits together" },
  },
  {
    path: "/inventory-management-software-india",
    breadcrumbName: "Inventory software",
    metaTitle: "Inventory management software | Zoveto",
    metaDescription:
      "Inventory software for Indian traders and manufacturers: stock by godown, reserved vs available, batch and expiry, reorder points and GST-ready valuation.",
    h1: "Inventory management software",
    directAnswer:
      "Inventory management software for an Indian business should tell you, for every item and every godown, what is on hand, what is already promised, what is in transit and what it is worth in the books.\nZoveto keeps those numbers on one posted record shared by sales, purchase, the warehouse and finance, so they do not drift apart between month-ends.",
    intro:
      "In most growing Indian businesses the stock figure exists three times: in Tally, in a godown register or Excel sheet, and in the salesperson's head. They agree after a physical count and drift apart the next morning. This page covers how Zoveto handles inventory for traders, distributors and manufacturers in India, and where a simpler tool would serve you better.",
    sections: [
      {
        h2: "The stock numbers that matter: on hand, reserved, available",
        paragraphs: [
          "On-hand stock is what is physically in a location. It is not what you can sell. A confirmed sales order reserves units at a specific warehouse, a dispatch reduces on-hand, and goods moving between branches sit in transit until the receiving site confirms them. Zoveto tracks each of these states separately and posts every movement when it happens, so available stock is honest for whoever is quoting.",
          "That is what stops two salespeople promising the same 50 cartons, and it is why quotes in Zoveto can check live free stock before the customer is told a delivery date.",
        ],
      },
      {
        h2: "Batches, expiry and dated goods",
        paragraphs: [
          "For FMCG, cosmetics, food, chemicals and other dated goods, a quantity without a batch is only half the truth. Zoveto tracks lots and batches with FIFO or FEFO rules, so the warehouse picks the right batch, near-expiry stock moves first, and a customer complaint can be traced back to the batch and the supplier receipt it came from.",
        ],
      },
      {
        h2: "Reorder points and purchasing",
        paragraphs: [
          "Low-stock rules are set from past demand rather than gut feel. When an item crosses its reorder point, Zoveto raises a purchase request, or a transfer from another site that has spare stock. Purchase orders go through approval, receipts are recorded as GRNs against the PO, and the supplier bill is matched to both before payment (a 3-way match). If you want to work out a reorder point by hand first, the free reorder point calculator shows the formula.",
        ],
      },
      {
        h2: "Stock value, GST and the books",
        paragraphs: [
          "Every receipt, issue, transfer and dispatch posts to the ledger, so inventory valuation in the balance sheet comes from the same movements the warehouse recorded. HSN codes live on the item master, and the dispatch gate holds any line without a cost or HSN before it can produce a wrong invoice. GSTR-1 and GSTR-3B packs are prepared from posted invoices, purchases and credit notes for your CA to file.",
          "Branch transfers can be invoiced for compliance without being counted as revenue. For importers, duty and landed cost recorded on the import shipment flow into inventory valuation rather than staying in a spreadsheet. If your CA still works in Tally, a one-way XML export lets them open the books there.",
        ],
      },
      {
        h2: "Dead stock and ageing",
        paragraphs: [
          "Slow movers rarely announce themselves. Ageing views by item and site flag stock that has not moved, before it ties up more working capital, and give purchase a reason to stop reordering it. For multi-branch businesses the same view shows whether slow stock at one godown could fill demand at another.",
        ],
      },
      {
        h2: "For manufacturers: raw material to finished goods",
        paragraphs: [
          "In a plant, inventory is written by production events: GRN of raw material, issue to a work order, return from production, finished-goods receipt and dispatch. The BOM pulls raw material usage straight from stock, so purchasing sees what the shop floor actually consumed rather than a number from last Sunday's count.",
        ],
      },
      {
        h2: "Who it fits, and who it doesn't",
        paragraphs: [
          "Zoveto fits traders, distributors, stockists and manufacturers with more than one location, many SKUs, or several people touching each order, where stock has to agree with sales commitments and the books every day. If you have one shop, a few dozen items and only need to print GST bills, a simple billing app will be cheaper and faster to start, and we will say so on the first call.",
        ],
      },
      {
        h2: "Moving your stock off Tally or Excel",
        paragraphs: [
          "Start with clean item masters (units, HSN codes, batches where relevant), agree opening stock by location with your CA, and run receiving and dispatch in Zoveto at one site for a few weeks. When counts match, add the other locations and the purchase flow. Our migration guides for Tally and Excel cover the export steps in more detail.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is the difference between inventory management and a WMS?",
        a: "Inventory management answers how much stock you have, where, in which batch and at what value. A warehouse management system runs the physical work inside the godown: receiving, put away, picking, packing, dispatch and counts. In Zoveto both sit on the same record.",
      },
      {
        q: "Can Zoveto show stock across godowns and branches?",
        a: "Yes. Stock is scoped per site, with inter-branch transfers, in-transit quantities and ageing by location.",
      },
      {
        q: "Does Zoveto keep HSN codes and GST on items?",
        a: "Yes. HSN codes are held on the item master, and a dispatch line without a cost or HSN is held before it ships. Tax invoices, and e-invoices and e-way bills where a GSP is configured, come from the posted dispatch.",
      },
      {
        q: "Our CA works in Tally. Can we still use Zoveto for inventory?",
        a: "Yes. Zoveto offers a one-way XML export so your CA can open the books in Tally. Day-to-day stock, orders and invoices run in Zoveto.",
      },
      {
        q: "Does it handle landed cost for imported goods?",
        a: "Yes, through the import module: duty and landed cost recorded on the import shipment flow into inventory valuation and finance.",
      },
      {
        q: "How do we start?",
        a: "Book a founder-led walkthrough with your item list and one week of stock movements. Qualified teams get a 15-day free trial on the plan they choose; there is no free tier.",
      },
    ],
    deepLink: { href: "/modules/inventory", label: "Explore inventory capabilities" },
  },
  {
    path: "/company-operating-system-india",
    breadcrumbName: "Company Operating System",
    metaTitle: "Company Operating System | Zoveto SMB stack",
    metaDescription:
      "Company Operating System for SMBs: inventory, GST billing, CRM & warehouse on one execution stack. No stitched ERP silos. Zoveto fit guide. Book a demo.",
    h1: "Company Operating System for SMBs",
    directAnswer:
      "A Company Operating System runs your core workflows, quote, stock, pick, dispatch, invoice, collect, on one posted record instead of WhatsApp + Excel bridges.\nZoveto is that OS for operations-heavy SMBs; traditional ERP checklists alone rarely fix execution seams.",
    intro:
      "If you are evaluating a Company Operating System for Indian SMBs, you are really asking whether sales, warehouse, and finance can trust the same numbers before month-end. Zoveto narrows scope to the operating spine teams actually run daily, then links modules so handoffs do not become integration projects.",
    sections: [
      {
        h2: "Why “ERP” buying checklists miss the point",
        paragraphs: [
          "ERP evaluations often optimise feature breadth while execution still breaks at the seam between CRM promises, warehouse reality, and GST lines. A Company Operating System optimises continuity of those steps for the industries it targets, not infinite vertical coverage.",
        ],
      },
      {
        h2: "How Zoveto differs from stitched stacks",
        paragraphs: [
          "Zoveto combines inventory, warehouse execution, CRM, finance, and optional AI assistance where teams define rules, aimed at trading, distribution, parts, and manufacturing patterns. Read the FAQ hub for cross-topic answers, then compare plans when you want numbers on the table.",
        ],
        bullets: [
          "Posted movements instead of reconciled extracts every Friday.",
          "Credit and availability enforced where orders are saved, not only in analysis decks.",
          "Branch-aware stock with in-transit states your sales team can quote against.",
        ],
      },
      {
        h2: "Next steps",
        paragraphs: [
          "Start with the product overview, skim the FAQ hub, and book a demo so we can map your quote-to-cash or inventory chain honestly, without forcing a category label that does not match your pain.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is a Company Operating System the same as ERP?",
        a: "ERP is often part of the stack, but the OS framing centres on execution continuity. Buyers should score how orders, stock, dispatch, and billing post, not how long the module menu is.",
      },
      {
        q: "When should an SMB choose an OS-first product?",
        a: "When throughput, branch complexity, or GST reconciliation drag is driven by handoffs, not by missing a single GL report. If seams cost margin weekly, OS-first fit matters.",
      },
      {
        q: "Does Zoveto replace WhatsApp entirely?",
        a: "WhatsApp may remain for external chatter, but operational truth should live in posted records. Zoveto targets teams ready to move approvals, stock, and tasks into the OS instead of informal channels.",
      },
      {
        q: "How does this relate to AI automation?",
        a: "Automation should sit on clean posted events with guardrails, Zoveto applies AI where repeat decisions are policy-bound, not as a black box on money postings.",
      },
      {
        q: "Where can I read broader questions beyond this page?",
        a: "Use the site FAQ hub for grouped answers across GST, inventory, CRM, and automation, then return here for category framing versus traditional ERP buying.",
      },
    ],
    deepLink: { href: "/faq", label: "Browse the FAQ hub" },
  },
  {
    path: "/crm-software-india",
    breadcrumbName: "CRM software",
    metaTitle: "CRM software | Zoveto sales CRM",
    metaDescription:
      "CRM software for Indian B2B teams: lead capture, follow-ups, quotes, orders, inventory checks, and collections on one operating record. Book a demo.",
    h1: "CRM software for B2B sales teams",
    directAnswer:
      "B2B teams need CRM that connects follow-ups to stock, quotes, orders, and dues.\nZoveto keeps CRM inside the same operating system as inventory and finance so promises stay executable.",
    intro:
      "CRM software for Indian B2B teams should not become another contact database beside WhatsApp, Excel, and billing. The useful CRM keeps sales commitments aligned with stock, dispatch, and collections.",
    sections: [
      {
        h2: "What to evaluate",
        paragraphs: [
          "Start with the daily path from enquiry to quotation to order. If sales needs to call the warehouse for every promise, the CRM is not connected deeply enough for a scaling business.",
        ],
        bullets: [
          "Lead capture from web, referral, WhatsApp, email, and field teams.",
          "Quote and order flow that checks stock and credit posture.",
          "Follow-up tasks tied to customer history and receivables.",
          "Owner visibility without asking each salesperson for a separate update.",
        ],
      },
      {
        h2: "How Zoveto fits",
        paragraphs: [
          "Zoveto CRM is built as part of the Company Operating System. That means sales context sits near inventory, warehouse, billing, and collections instead of living in a separate sales-only universe.",
        ],
      },
      {
        h2: "Best fit",
        paragraphs: [
          "Use this page if you run distribution, trading, manufacturing, or warehouse-led operations where every promise has stock, dispatch, and cash consequences.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is Zoveto a standalone CRM?",
        a: "Zoveto includes CRM workflows, but its strongest fit is CRM connected to inventory, orders, and finance. If you only need lightweight contact tracking, a narrower CRM may be enough.",
      },
      {
        q: "Can sales teams follow up from WhatsApp context?",
        a: "Zoveto is designed around multi-channel follow-up discipline. WhatsApp can remain a communication channel, but operational promises should live in structured customer records.",
      },
      {
        q: "How does CRM connect to stock?",
        a: "Quotes and orders should respect posted availability, reservations, and credit posture. That is the difference between a contact tool and an operations-aware CRM.",
      },
      {
        q: "Who should consider Zoveto CRM?",
        a: "SMBs where sales, dispatch, inventory, and finance frequently disagree are better candidates than teams that only need simple pipeline tracking.",
      },
      {
        q: "Where should we start in a demo?",
        a: "Bring one real lead-to-order flow. We can map enquiry capture, quote creation, stock check, order confirmation, dispatch, and collection visibility.",
      },
    ],
    deepLink: { href: "/modules/crm", label: "Explore CRM capabilities" },
  },
  {
    path: "/hr-payroll-software-india",
    breadcrumbName: "HR payroll",
    metaTitle: "HR & Payroll Software for Factories in India | Zoveto",
    metaDescription:
      "Payroll from biometric attendance for Indian plants, warehouses and shops: shift rules, late marks, overtime, leave, PF, ESI and TDS, and payslips.",
    h1: "HR and payroll software for Indian factories, warehouses and shops",
    directAnswer:
      "Zoveto pays salary from the same attendance day HR approved: biometric punches, your shift and overtime rules, leave and corrections all sit on one record before the payroll run.\nPF, ESI and TDS are calculated in the run you approve, and payslips come out of it. Filing on government portals stays with you or your CA.",
    intro:
      "Payroll in an Indian plant, godown or showroom is rarely hard because of the salary formula. It is hard because the month's attendance arrives as a device export, a register and a stack of WhatsApp messages about late marks, half days and overtime. Zoveto HRMS is built for that kind of team: shift-based staff, biometric devices and an owner who wants wages to match the work done.",
    sections: [
      {
        h2: "Where payroll actually breaks in a shift-based business",
        paragraphs: [
          "By the time HR opens the salary sheet, the mistakes have already happened: a missing out-punch nobody fixed, overtime approved on a call, a leave taken but never applied, a device that stopped syncing on a Tuesday. Each one becomes a month-end argument.",
          "Zoveto moves that work into the month. Exceptions show up the day they happen, and payroll reads attendance that has already been reviewed and approved.",
        ],
      },
      {
        h2: "How a payroll month runs in Zoveto",
        paragraphs: [],
        bullets: [
          "Punch: biometric devices push punches to the attendance desk, which shows who is in, who has left and who has not punched today. Punch imports land on the same desk.",
          "Rules: your company settings decide working hours, late marks, weekly off, full, half and short days, lunch and when overtime starts. The shift assigned to each person drives their late and early marks.",
          "Review: days with no leaving punch and bad punches go to a review queue, so HR fixes them during the month instead of guessing at payroll.",
          "Approve: leave requests and overtime are approved against the same attendance day payroll pays from.",
          "Run: salary is calculated from the approved month with PF, ESI and TDS, and payslips are produced from that run.",
        ],
      },
      {
        h2: "Biometric devices and attendance safeguards",
        paragraphs: [
          "Zoveto works with devices that push punches to a cloud server, such as eSSL-style devices using the ADMS push method. Each device ID is linked to a person once, after someone confirms the match, so a punch is never guessed onto the wrong employee. Not every vendor is supported out of the box; confirm your model in the demo.",
          "Two safeguards matter at payroll time. Old punches that sync late do not rewrite hand-entered attendance older than a week, and a clock that goes silent during working hours raises a review instead of quietly marking people absent.",
        ],
      },
      {
        h2: "Statutory deductions: what Zoveto does and what stays with your CA",
        paragraphs: [
          "PF, ESI and TDS are calculated inside the payroll run, so the deductions on a payslip follow from the salary structure and the approved attendance. Zoveto does not file returns or make statutory payments on government portals for you. Your HR, accounts team or CA still files, using figures from the run.",
          "If you need a payroll provider that also files challans and returns, or you have state-specific items your current process depends on, raise them in the walkthrough and check them before you commit. It is better to know the boundary on day one than at the first deadline.",
        ],
      },
      {
        h2: "Why HR sits in the same system as operations",
        paragraphs: [
          "For a warehouse or factory, attendance, shifts and overtime are operating data, not just HR records. In Zoveto, HRMS is connected to finance and analytics, so salary cost sits next to the stock, orders and dispatch it pays for. Tasks and attendance also roll into people scorecards, so an owner can see who is present and what got done without asking for a report.",
          "Staff who do not have a Zoveto login can still be paid once a salary structure exists for them, which suits floor and godown teams who will never open the software.",
        ],
      },
      {
        h2: "Who it is for, and who it is not for",
        paragraphs: [
          "A good fit: manufacturers, distributors, warehouses and multi-outlet traders with shift workers, biometric attendance, overtime and leave rules, especially if they also want inventory, sales or finance on the same record. HRMS can be bought as its own module or with the other Zoveto modules.",
          "Probably not the right fit: an office-only team that just needs salary slips and filing, or a business that wants payroll fully outsourced including statutory payments. A standalone payroll service may be simpler there.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can payroll be calculated directly from biometric attendance?",
        a: "Yes. Payroll reads the approved attendance month, built from biometric punches, your shift and overtime rules, leave and corrections, so HR does not rebuild attendance in a spreadsheet.",
      },
      {
        q: "Does Zoveto file PF, ESI and TDS returns?",
        a: "No. PF, ESI and TDS are calculated in the payroll run you approve. Filing and payment on government portals stays with your HR, accounts team or CA, using figures from that run.",
      },
      {
        q: "Can we set our own late, half-day and overtime rules?",
        a: "Yes. Working hours, late marks, weekly off, full, half and short days, lunch and overtime start are company settings, and each person's shift drives their late and early marks.",
      },
      {
        q: "What happens when someone forgets to punch out?",
        a: "The day appears in the list of days with no leaving punch, so HR can correct it during the month. Payroll then pays from the corrected, approved day.",
      },
      {
        q: "Do floor and godown staff need a Zoveto login?",
        a: "No. Staff without a login can be paid once a salary structure exists for them; their attendance comes from the biometric device.",
      },
      {
        q: "Can we buy HR and payroll without the rest of Zoveto?",
        a: "Yes. HRMS is sold as its own module and can be combined with inventory, CRM or finance later on the same record. See the pricing page, or book a walkthrough for a 15-day free trial if you qualify.",
      },
    ],
    deepLink: { href: "/product/biometric-attendance", label: "See biometric attendance with payroll" },
  },
  {
    path: "/ai-business-automation-india",
    breadcrumbName: "AI automation",
    metaTitle: "AI business automation | Zoveto",
    metaDescription:
      "AI business automation for Indian SMB operations: alerts, exception queues, follow-up nudges, low-stock signals, and controlled workflows inside Zoveto. Book demo.",
    h1: "AI business automation for SMB operations",
    directAnswer:
      "AI automation is useful only when it works on clean operating records and clear rules.\nZoveto applies automation to exception queues, reminders, stock signals, and operational nudges inside one business system.",
    intro:
      "AI business automation for Indian SMB teams should not mean black-box posting on money or tax workflows. It should start with low-risk, high-frequency operating loops teams already understand.",
    sections: [
      {
        h2: "Where automation should start",
        paragraphs: [
          "The safest early wins are nudges and exception queues: overdue follow-ups, low stock, stalled approvals, delayed dispatches, and missing collections tasks.",
        ],
        bullets: [
          "Low-stock and reorder alerts from posted inventory.",
          "Lead and collection follow-up reminders with named owners.",
          "Dispatch and approval exception queues.",
          "Anomaly signals reviewed by humans before risky action.",
        ],
      },
      {
        h2: "Guardrails matter",
        paragraphs: [
          "Automation quality depends on clean masters, ownership, and rules. Zoveto positions AI as assistance on top of the operating record, not as a replacement for controls.",
        ],
      },
      {
        h2: "How to evaluate fit",
        paragraphs: [
          "Bring three repetitive decisions your managers make weekly. A good automation fit has clear inputs, clear owner, clear exception path, and measurable time saved.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does Zoveto use AI to post financial transactions automatically?",
        a: "Risky money and tax workflows should keep human-controlled approvals. Zoveto focuses automation on assistance, queues, reminders, and controlled operational signals.",
      },
      {
        q: "What is a safe first automation?",
        a: "Overdue task reminders, low-stock alerts, and stalled lead nudges are safer first steps because they improve action without silently changing records.",
      },
      {
        q: "Do we need clean data before automation?",
        a: "Yes. Dirty item masters, branch rules, or customer records will make automation noisy. Fix ownership before scaling automation.",
      },
      {
        q: "How should we measure automation value?",
        a: "Track response time, missed follow-ups, stockout frequency, and correction rate before and after each automation.",
      },
      {
        q: "Where is automation visible in Zoveto?",
        a: "Automation appears through alerts, exception queues, and module-level workflows on the web, and through Zovi, the AI on WhatsApp, and its Daily Hustle List morning plan for verified owners. All of it reads the same operating record.",
      },
    ],
    deepLink: { href: "/whatsapp", label: "Meet Zovi, the AI on WhatsApp" },
  },
  {
    path: "/gst-billing-software-india",
    breadcrumbName: "GST billing",
    metaTitle: "GST billing software | Zoveto",
    metaDescription:
      "GST billing software for Indian operations teams: invoices, credit notes, dispatch context, branch transfers, and ledger visibility in one system. Book a demo.",
    h1: "GST billing software for operations teams",
    directAnswer:
      "GST billing works best when invoice lines inherit from real dispatch and return records.\nZoveto connects orders, stock, billing, and finance so GST work is not recreated from paperwork.",
    intro:
      "GST billing software for Indian trading, distribution, and manufacturing teams should stay connected to what actually moved, not only produce invoice PDFs.",
    sections: [
      {
        h2: "What to validate",
        paragraphs: [
          "Trace one order from confirmation to dispatch to invoice to credit note. If quantities or tax context are retyped, reconciliation risk remains.",
        ],
        bullets: [
          "Invoice lines tied to order and dispatch context.",
          "Credit notes linked to returns and reason codes.",
          "Branch and GST registration structure mapped clearly.",
          "Finance visibility into posted stock and sales events.",
        ],
      },
      {
        h2: "How Zoveto fits",
        paragraphs: [
          "Zoveto finance is designed to follow operational events. That gives billing teams cleaner source context and reduces the gap between warehouse truth and ledger truth.",
        ],
      },
      {
        h2: "Compliance note",
        paragraphs: [
          "GST settings, rates, registration mapping, and filing review remain business responsibilities. The software should preserve traceability and reduce duplicate entry.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is Zoveto a GST invoice generator?",
        a: "Zoveto supports GST-aware billing inside a broader operating system. It is not only a standalone invoice PDF tool.",
      },
      {
        q: "Can invoices inherit from dispatch?",
        a: "That is the intended operating model: dispatch closure should provide quantities and context for billing rather than forcing re-entry.",
      },
      {
        q: "Does Zoveto handle credit notes and returns?",
        a: "Returns and credit notes should link to original operational context so reconciliation is traceable. Bring your scenarios to a demo.",
      },
      {
        q: "Can multiple GST registrations be mapped?",
        a: "Multi-registration setups should be reviewed during onboarding so entities, branches, and ledgers align with your actual structure.",
      },
      {
        q: "Who should read this page?",
        a: "Teams where billing, warehouse, and finance currently reconcile invoices from separate files, slips, or chat messages.",
      },
    ],
    deepLink: { href: "/modules/finance", label: "Explore Finance capabilities" },
  },
  {
    path: "/tally-alternative-india",
    breadcrumbName: "Tally alternative",
    metaTitle: "Tally alternative | Zoveto",
    metaDescription:
      "Evaluate Zoveto as a Tally alternative for Indian SMBs that need inventory, warehouse, CRM, GST billing, and operations in one system. Book a demo.",
    h1: "Tally alternative for SMB operations",
    directAnswer:
      "Tally remains strong for accounting-led teams, but many growing SMBs need execution beyond vouchers.\nZoveto is a Tally alternative when sales, warehouse, inventory, and billing need one operating record.",
    intro:
      "A Tally alternative for Indian SMBs should be evaluated honestly. If pain is only accounting, Tally may be enough. If warehouse, sales, dispatch, and billing drift, the operating system layer matters.",
    sections: [
      {
        h2: "When to consider a move",
        paragraphs: [
          "Consider a broader system when orders are tracked outside the ledger, inventory is corrected late, dispatch proof is scattered, and customer follow-ups live in personal phones.",
        ],
        bullets: [
          "Sales promises need live stock context.",
          "Warehouse execution needs tasks and scan-ready discipline.",
          "Billing should inherit from dispatch.",
          "Leadership needs current operational visibility, not only month-end books.",
        ],
      },
      {
        h2: "When Tally may remain enough",
        paragraphs: [
          "If your business is finance-led, low complexity, and already disciplined around vouchers with light inventory, staying with Tally can be pragmatic.",
        ],
      },
      {
        h2: "How Zoveto fits",
        paragraphs: [
          "Zoveto is positioned for teams that need CRM, inventory, warehouse, finance, and automation to work from one operating record.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does Zoveto replace Tally for every business?",
        a: "No. Zoveto is a better fit when operations have outgrown voucher-only discipline. Some finance-led businesses can stay with Tally.",
      },
      {
        q: "Can we migrate from Tally gradually?",
        a: "Migration scope depends on masters, opening balances, history depth, and rollout risk. A phased approach is usually safer than a rushed switch.",
      },
      {
        q: "What should we compare first?",
        a: "Compare quote-to-cash, dispatch-to-invoice, branch stock, and collections visibility. Those workflows reveal whether accounting-only tooling is enough.",
      },
      {
        q: "Is Zoveto cloud-based?",
        a: "Zoveto is designed as a web-based operating system for teams that need shared operational visibility across roles and locations.",
      },
      {
        q: "Where can I see the detailed comparison?",
        a: "Read the Tally vs Zoveto comparison page, then book a demo with one real workflow from your business.",
      },
    ],
    deepLink: { href: "/compare/tally-vs-zoveto", label: "Read Tally vs Zoveto" },
  },
  {
    path: "/erp-software-distributors-india",
    breadcrumbName: "Distributor ERP",
    metaTitle: "ERP software distributors | Zoveto",
    metaDescription:
      "ERP software for Indian distributors: depot stock, beat sales, credit limits, dispatch, GST billing, collections, and branch visibility in one OS. Demo.",
    h1: "ERP software for distributors",
    directAnswer:
      "Distributors need ERP that connects depot stock, orders, credit, dispatch, billing, and collections.\nZoveto gives distribution teams one operating record instead of branch sheets and delayed reports.",
    intro:
      "ERP software for Indian distributors should reduce order tracking gaps, stock mismatch, delayed fulfillment, and credit confusion across depots, branches, and field teams.",
    sections: [
      {
        h2: "Distribution workflows to evaluate",
        paragraphs: [
          "The right system should show what is available, what is committed, what is in transit, what is blocked by credit, and what has actually shipped.",
        ],
        bullets: [
          "Depot and branch inventory with in-transit visibility.",
          "Order release tied to credit and stock rules.",
          "Pick, pack, dispatch, invoice, and collection continuity.",
          "Route, beat, or customer visibility where relevant.",
        ],
      },
      {
        h2: "How Zoveto fits",
        paragraphs: [
          "Zoveto connects CRM, warehouse, inventory, finance, and analytics so distributors stop rebuilding operational truth at the end of each week.",
        ],
      },
      {
        h2: "Best first demo flow",
        paragraphs: [
          "Use a real high-volume order path: enquiry, availability check, credit decision, pick, dispatch, invoice, and collection task.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can Zoveto support multiple depots?",
        a: "Zoveto is designed for multi-location operating visibility. Your branch and entity structure should be mapped during discovery.",
      },
      {
        q: "How does ERP reduce stock mismatch?",
        a: "Stock improves when transfers, reservations, GRN, picks, dispatches, and returns post as work happens instead of being reconstructed later.",
      },
      {
        q: "Can credit limits affect order release?",
        a: "That is a key distribution workflow. Credit posture should be visible before goods leave, not only after finance reviews aging reports.",
      },
      {
        q: "Does this replace a standalone CRM?",
        a: "For distribution workflows, CRM works best when it is tied to orders, stock, and collections. Zoveto targets that connected use case.",
      },
      {
        q: "Where should distributors read next?",
        a: "Read the distribution industry page, inventory page, and pricing page before booking a workflow-specific demo.",
      },
    ],
    deepLink: { href: "/industries/distribution", label: "Explore distribution workflows" },
  },
  {
    path: "/migrate-from-tally",
    breadcrumbName: "Migrate from Tally",
    metaTitle: "Migrate from Tally to ERP: Cutover Guide | Zoveto",
    metaDescription:
      "Move from Tally to an ERP without breaking GST or the books: what to export, cutover date, opening balances, open bills, invoice series and parallel run.",
    h1: "How to migrate from Tally to an ERP",
    directAnswer:
      "Move masters, opening balances, open bills and opening stock as of one clean cutover date, and leave past vouchers in Tally as a read-only archive.\nDecide first whether Zoveto takes over only operations (orders, stock, dispatch) or the books as well, because that choice sets everything else.",
    intro:
      "This guide is for Indian distributors, traders and manufacturers whose books are in Tally but whose orders, stock and dispatch live in Excel and WhatsApp. It covers what to export, how to pick the cutover date, how to keep GST invoice numbering and opening balances clean, and how long to run both systems side by side.",
    sections: [
      {
        h2: "First decide what is moving: operations, or operations and books",
        paragraphs: [
          "Most migration plans go wrong because nobody agreed on the scope. There are two honest shapes, and both are common.",
          "Operations first. Quotations, sales orders, stock by godown, picking, dispatch and collection follow-ups move to Zoveto. Tally, Busy or Marg stays the statutory ledger for now. This is the smaller move and suits teams where accounts is under control but everything before the invoice is not.",
          "Full cutover. Zoveto also becomes the book of record: tax invoices, collections, vendor bills and the cashbook post to one ledger, and P&L, balance sheet, cash flow and GSTR-1/3B packs come from it. Past years stay in Tally. For your CA, Zoveto has a one-way XML export so the books can still be opened in Tally.",
        ],
      },
      {
        h2: "What to export from Tally, and what to leave there",
        paragraphs: [
          "Export the lists you will keep using and the balances on the cutover date, not the whole history. A typical export pack looks like this:",
        ],
        bullets: [
          "Ledgers and groups, mapped to the chart of accounts you will use going forward (merge duplicates now, not after go-live).",
          "Customer and supplier masters with GSTIN, state, billing and shipping addresses, credit terms and contact person.",
          "Stock items with unit, alternate unit, HSN code, GST rate, batch and expiry where you track them, and godown.",
          "Closing stock on the cutover date by item, godown and batch, with value, agreed with your CA.",
          "Open receivables and payables bill by bill (invoice number, date, amount due), not one balance per party, so collection follow-ups and ageing work from day one.",
          "Trial balance on the cutover date, used later to check that every ledger opened at the right figure.",
        ],
      },
      {
        h2: "Picking the cutover date",
        paragraphs: [
          "Choose the first day of a month, and if the timing allows, the start of a financial year on 1 April. A month start keeps GSTR-1 and GSTR-3B for that period in one system, so your CA is not stitching two sources together for one return. A financial-year start is cleaner still, because the closing balances are already being finalised for audit.",
          "Avoid cutting over in the middle of a heavy dispatch season or a GST return week. A quieter month gives the team time to learn the new screens on real orders.",
        ],
      },
      {
        h2: "GST settings to recreate before the first invoice",
        paragraphs: [
          "GST details are where small migration mistakes turn into notices months later. Before the first live invoice in Zoveto, check:",
        ],
        bullets: [
          "Every GSTIN you bill from, with its state, so place of supply decides CGST/SGST or IGST correctly.",
          "HSN codes and GST rates on each item, compared against your last few months of Tally invoices.",
          "A new invoice series per GSTIN. Invoice numbers must stay unique within a financial year, so a mid-year switch needs a prefix that cannot clash with numbers already issued from Tally.",
          "e-invoice and e-way bill settings, which Zoveto generates where a GSP is configured for your account.",
          "Branch or depot transfers, which Zoveto can invoice for compliance without booking them as revenue.",
        ],
      },
      {
        h2: "Run both systems side by side, then sign off",
        paragraphs: [
          "For the first weeks, run real orders through Zoveto while the earlier system is still there to compare against. The check is simple: the same day's dispatches, invoices and stock movements should give the same totals in both. When they do, stop entering in Tally and make Zoveto the system for that workflow.",
          "Finance signs off on a short list: opening trial balance matches, closing stock value matches, open bills by party match, invoice series and tax settings are right, and the first GSTR-1 pack looks like the Tally one would have. Keep Tally installed and read-only for history, audits and old queries.",
        ],
      },
      {
        h2: "Who should, and should not, move off Tally",
        paragraphs: [
          "Moving makes sense when the pain is around the books rather than inside them: stock that does not match between godowns, orders confirmed on WhatsApp and typed in later, dispatches nobody can trace, and collections that depend on one person's memory. Zoveto keeps sales, inventory, warehouse, GST billing and finance on one record, so the invoice comes from what actually shipped.",
          "Stay on Tally if accounting is the only workload, you run from one location, and your team is fast and accurate in vouchers. In that case a migration adds risk without fixing anything. The walkthrough is the place to test this: bring one real order and see whether the gap is operational or not.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can we keep Tally for accounts and move only operations to Zoveto?",
        a: "Yes. Many teams start that way: orders, stock, dispatch and collections run in Zoveto while Tally, Busy or Marg stays the statutory books. You can move the books later from a clean month or financial-year start.",
      },
      {
        q: "Do we have to migrate all our old Tally vouchers?",
        a: "Usually not. Move masters, opening balances, open bills and opening stock as of the cutover date, and keep past years in Tally as a read-only archive for audits and old queries.",
      },
      {
        q: "What is the best date to switch from Tally?",
        a: "The first day of a month, ideally 1 April. That keeps each GST return period in one system and lines the opening balances up with figures your CA is already finalising.",
      },
      {
        q: "How do GST invoice numbers work if we switch mid-year?",
        a: "Invoice numbers must be unique within a financial year, so set up a new series per GSTIN with a prefix that cannot repeat any number already issued from Tally that year.",
      },
      {
        q: "Can our CA still work in Tally after we move?",
        a: "Yes. Zoveto prepares GSTR-1 and GSTR-3B packs and financial statements from its ledger, and has a one-way XML export so your CA can open the books in Tally if they prefer.",
      },
      {
        q: "How do we plan our own migration with Zoveto?",
        a: "Book a founder-led walkthrough with your Tally setup in mind: number of GSTINs, godowns, items and open bills. Qualified teams get a 15-day free trial, and onboarding is scoped to their data and sites.",
      },
    ],
    deepLink: { href: "/compare/tally-vs-zoveto", label: "Compare Tally and Zoveto" },
  },
  {
    path: "/migrate-from-zoho",
    breadcrumbName: "Migrate from Zoho",
    metaTitle: "Migrate from Zoho to Zoveto | Guide",
    metaDescription:
      "Migration guide for Indian teams moving from a Zoho app stack to Zoveto: CRM, inventory, finance, integrations, ownership, and rollout phases. Book demo.",
    h1: "Migrate from a Zoho app stack to Zoveto",
    directAnswer:
      "Moving from Zoho is mostly an integration and ownership decision.\nZoveto helps when teams want CRM, inventory, warehouse, and finance on one operating record instead of many app seams.",
    intro:
      "Migrating from Zoho for Indian SMB teams should start by mapping which apps hold customer, item, order, invoice, and task truth today.",
    sections: [
      {
        h2: "Before migration",
        paragraphs: [
          "List every Zoho app and integration involved in lead capture, quotation, inventory, billing, support, and reporting. The risk is usually hidden in handoffs.",
        ],
        bullets: [
          "Map CRM fields and pipeline stages.",
          "Review item, customer, vendor, and price list data.",
          "Identify custom workflows and automations that must be replaced.",
          "Decide which reports are business-critical after cutover.",
        ],
      },
      {
        h2: "When migration makes sense",
        paragraphs: [
          "Migration makes sense when the cost of keeping apps synchronized is greater than the flexibility those separate apps provide.",
        ],
      },
      {
        h2: "How Zoveto differs",
        paragraphs: [
          "Zoveto narrows scope around the operating loop: CRM, inventory, warehouse, billing, and finance continuity for teams that need fewer seams.",
        ],
      },
    ],
    faqs: [
      {
        q: "Should we migrate every Zoho app?",
        a: "No. First identify which apps carry operational truth. Some marketing or support tools may remain separate depending on fit.",
      },
      {
        q: "What is the biggest migration risk?",
        a: "Hidden custom automations and field logic. Document them before deciding what Zoveto should replace.",
      },
      {
        q: "Can CRM data move into Zoveto?",
        a: "CRM migration depends on field quality, pipeline design, duplicates, and whether historical activities are needed after cutover.",
      },
      {
        q: "When should Zoho remain in place?",
        a: "If your team benefits from Zoho's broad app catalog and can govern integrations well, migration may not be necessary.",
      },
      {
        q: "Where can I compare the systems?",
        a: "Read the Zoho vs Zoveto comparison, then bring your current app map to a demo.",
      },
    ],
    deepLink: { href: "/compare/zoho-vs-zoveto", label: "Compare Zoho and Zoveto" },
  },
  {
    path: "/migrate-from-excel",
    breadcrumbName: "Migrate from Excel",
    metaTitle: "Migrate from Excel to ERP | Zoveto",
    metaDescription:
      "Move from Excel operations to Zoveto for Indian SMBs: cleaner masters, stock control, CRM, dispatch, billing, permissions, and staged rollout. Book demo.",
    h1: "Migrate from Excel operations to Zoveto",
    directAnswer:
      "Excel migration is deciding who owns each record after go-live, not only importing sheets.\nZoveto helps teams move stock, CRM, dispatch, and billing into one controlled operating system.",
    intro:
      "Migrating from Excel for Indian SMB teams should focus on record ownership, workflow discipline, and clean master data before importing anything into a new system.",
    sections: [
      {
        h2: "What to clean first",
        paragraphs: [
          "Spreadsheets usually hide duplicates, stale SKUs, inconsistent units, missing GST data, and unofficial process rules. Clean those before treating the sheet as truth.",
        ],
        bullets: [
          "Item, customer, vendor, branch, and unit masters.",
          "Opening stock and location-level balances.",
          "User roles for who can edit what after go-live.",
          "Approval paths that currently happen informally.",
        ],
      },
      {
        h2: "Phased rollout",
        paragraphs: [
          "Start with the highest pain workflow: inventory, quote-to-order, dispatch, or billing. Prove adoption before migrating every spreadsheet.",
        ],
      },
      {
        h2: "How Zoveto fits",
        paragraphs: [
          "Zoveto replaces spreadsheet bridges with posted workflows and permissions so operations stop depending on file versions and tribal memory.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can Zoveto import Excel data?",
        a: "Data import is part of onboarding, but the important work is cleaning masters and deciding ownership before go-live.",
      },
      {
        q: "Should all sheets be migrated?",
        a: "No. Some sheets are reports, some are process notes, and some are broken source data. Only operational records that matter should move.",
      },
      {
        q: "What is the safest first workflow?",
        a: "Choose the workflow causing daily leakage, often stock control, order tracking, dispatch, or collections.",
      },
      {
        q: "How do permissions change after Excel?",
        a: "Role-based access replaces everyone-editing-everything. That reduces accidental changes and makes accountability clearer.",
      },
      {
        q: "How long does an Excel migration take?",
        a: "It depends on data cleanliness, number of users, branches, and workflow scope. A staged rollout is usually safer than a rushed import.",
      },
    ],
    deepLink: { href: "/product", label: "See the Zoveto product overview" },
  },
  ...ICP_LANDINGS,
];

// Merge depth content (keyword-targeted meta/H1, workflow sections, FAQs, related links).
for (const l of landings) {
  const d = SEO_LANDING_DEPTH[l.path];
  if (!d) continue;
  l.metaTitle = d.metaTitle;
  l.metaDescription = d.metaDescription;
  l.h1 = d.h1;
  l.eyebrow = d.eyebrow;
  l.sections = [...l.sections.filter((s) => s.h2 !== "How Zoveto fits"), ...d.sections];
  l.faqs = [...l.faqs, ...d.faqs];
  l.related = d.related;
}

export const SEO_LANDING_PATHS: readonly string[] = landings.map((l) => l.path);

export function getAllSeoLandings(): readonly SeoLanding[] {
  return landings;
}

export function getSeoLandingByPath(path: string): SeoLanding | undefined {
  return landings.find((l) => l.path === path);
}
