/**
 * Everything the hub says and links to, in one typed place. Edit here; components hold no copy or facts.
 * Facts that already live elsewhere (phone, email, address, social, trial, prices, industries) are imported,
 * never retyped. lib/hub.test.ts checks that every internal link is a real route and every file exists.
 */
import { LEAD_STAFF_INBOX } from "@/lib/lead-intake-mail";
import { LEGAL_ENTITY_REGISTERED_OFFICE } from "@/lib/legal-entity";
import { WHATSAPP_FLOAT_PHONE, CONTACT_PHONE_TEL, getContactPhoneDisplay } from "@/lib/whatsapp-float";
import { INSTAGRAM_URL, LINKEDIN_COMPANY_URL, TWITTER_URL, YOUTUBE_URL } from "@/lib/social";
import { EARLY_ACCESS_CTA_HREF } from "@/lib/marketing-cta";
import type { HubIndustrySlug } from "@/lib/hub/campaigns";

/** Languages with a complete, reviewed translation. A picker appears only when there is more than one. */
export const HUB_LOCALES = { en: { label: "English", dir: "ltr", htmlLang: "en-IN" } } as const;
export type HubLocale = keyof typeof HUB_LOCALES;

/** Switch a section off without touching components. */
export const HUB_SECTIONS = {
  film: true,
  screens: true,
  industries: true,
  modules: true,
  zovi: true,
  resources: true,
  contact: true,
  founders: true,
  enquiry: true,
  social: true,
} as const;

export const HUB_META = {
  title: "Zoveto Business Hub | Explore, Connect and Book a Demo",
  description:
    "Everything about Zoveto in one place: see the product, find your industry, book a demo, chat on WhatsApp or save our contact.",
} as const;

export const HUB_SHARE_TEXT =
  "Discover Zoveto — one operating system for distributors, traders and manufacturers.";

const whatsappMessage = (text: string) =>
  `https://wa.me/${WHATSAPP_FLOAT_PHONE}?text=${encodeURIComponent(text)}`;

export const HUB_LINKS = {
  demo: EARLY_ACCESS_CTA_HREF,
  whatsapp: whatsappMessage(
    "Hi Zoveto team, I scanned your business QR code and would like to understand how Zoveto can help my company.",
  ),
  /** For visitors who did not come from a QR code: the message should be true for them too. */
  whatsappPlain: whatsappMessage(
    "Hi Zoveto team, I am on your business hub and would like to understand how Zoveto can help my company.",
  ),
  phone: CONTACT_PHONE_TEL,
  email: `mailto:${LEAD_STAFF_INBOX}`,
  directions: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `Zoveto Technologies, ${LEGAL_ENTITY_REGISTERED_OFFICE}`,
  )}`,
  vcard: "/hub/zoveto.vcf",
} as const;

export const HUB_CONTACT = {
  phoneDisplay: getContactPhoneDisplay(),
  email: LEAD_STAFF_INBOX,
  address: LEGAL_ENTITY_REGISTERED_OFFICE,
} as const;

export const HUB_IDENTITY = {
  headline: "Where system becomes one.",
  description:
    "One operating system for distributors, traders and manufacturers. Connect your sales, inventory, procurement, production, finance, HR and business intelligence.",
  trust: "Founder-led onboarding. 14-day free trial for qualified teams.",
} as const;

export const HUB_FILM = {
  title: "One order, every team",
  text: "Each team adds its step to the same order, so nobody types it again or calls to ask where it is.",
  src: "/hub/film/one-order.mp4",
  poster: "/hub/film/one-order.webp",
  width: 900,
  height: 980,
  /** Same content in words, for screen readers and anyone who can't play video. */
  alt: "One sample order, SO/00010, moves through eight steps on a single record: lead, sales order, planning, procurement, production, quality control, dispatch and invoice.",
} as const;

export type HubVideo = { id: string; title: string; text: string; src: string; poster: string; width: number; height: number; size: string };
export const HUB_VIDEOS: readonly HubVideo[] = [
  {
    id: "distribution",
    title: "Quote to GST invoice",
    text: "30 seconds. Command Center, quotations, picking and invoices.",
    src: "/videos/product-demo.mp4",
    poster: "/videos/product-demo-poster.jpg",
    width: 1920,
    height: 1080,
    size: "5.4 MB",
  },
  {
    id: "manufacturing",
    title: "Order to filling line",
    text: "18 seconds. Order tracking, materials, batch quality and line clearance.",
    src: "/hub/film/real-screens.mp4",
    poster: "/hub/film/real-screens.webp",
    width: 1280,
    height: 960,
    size: "1.2 MB",
  },
];

export type HubScreen = { id: string; label: string; src: string; width: number; height: number; text: string; alt: string; href: string; hrefLabel: string };
/** Real product screens with demonstration data only. Sources: motion/hub/assets/SOURCES.md. */
export const HUB_SCREENS: readonly HubScreen[] = [
  {
    id: "orders",
    label: "Order tracker",
    src: "/hub/screens/order-tracker.webp",
    width: 1450,
    height: 906,
    text: "See which stage an order has reached and what is still waiting.",
    alt: "Order SO/00010 for GlowCare Retail, 150 pieces of Vitamin C Face Serum. Planning, purchase and procurement are done and the order is now at production.",
    href: "/ppic-software",
    hrefLabel: "Manufacturing and PPIC",
  },
  {
    id: "planning",
    label: "Planning",
    src: "/hub/screens/planning.webp",
    width: 1450,
    height: 906,
    text: "Check every raw and packing material for an order before you buy.",
    alt: "Planning stage showing required, usable, incoming and short quantities for each material, all marked ready.",
    href: "/modules/procurement",
    hrefLabel: "Procurement",
  },
  {
    id: "quality",
    label: "Quality",
    src: "/hub/screens/pilot-qc.webp",
    width: 1450,
    height: 906,
    text: "Record expected and actual results against the batch itself.",
    alt: "Pilot batch quality check with expected value, actual value and a pass result for colour, odour, pH, viscosity and more.",
    href: "/industries/cosmetics-fmcg",
    hrefLabel: "FMCG and cosmetics",
  },
  {
    id: "filling",
    label: "Filling",
    src: "/hub/screens/line-clearance.webp",
    width: 1450,
    height: 906,
    text: "Clear the line point by point before a batch is filled.",
    alt: "Line clearance checklist with five points marked pass and a complete filling button.",
    href: "/industries/manufacturing",
    hrefLabel: "Manufacturing",
  },
  {
    id: "warehouse",
    label: "Warehouse",
    src: "/hub/screens/warehouse.webp",
    width: 1040,
    height: 492,
    text: "Know what is ready to pick, being packed, or blocked.",
    alt: "Pick list with 53 ready orders, 317 units to pick, 20 picking, 13 packing, 33 ready to dispatch and 1 blocked.",
    href: "/modules/wms",
    hrefLabel: "Warehouse management",
  },
  {
    id: "sales",
    label: "Sales",
    src: "/hub/screens/sales.webp",
    width: 1240,
    height: 425,
    text: "Turn accepted quotations into orders from one list.",
    alt: "Sales quotations page with a queue of packs to ship, rework, approvals and tasks.",
    href: "/modules/crm",
    hrefLabel: "Sales and CRM",
  },
];

/**
 * Order and short labels for the six live industry pages. The points shown come from lib/industries.ts, so the
 * hub can't claim something the industry page doesn't.
 */
export const HUB_INDUSTRIES: readonly { slug: HubIndustrySlug; label: string; text: string; modules: readonly { label: string; href: string }[]; video?: string }[] = [
  {
    slug: "cosmetics-fmcg",
    label: "FMCG and cosmetics",
    text: "From formula and sample to batch, packaging and dispatch.",
    modules: [
      { label: "PPIC", href: "/ppic-software" },
      { label: "Procurement", href: "/modules/procurement" },
    ],
    video: "manufacturing",
  },
  {
    slug: "manufacturing",
    label: "Manufacturing",
    text: "Planning, materials, production, quality and finished goods.",
    modules: [
      { label: "PPIC", href: "/ppic-software" },
      { label: "Inventory", href: "/modules/inventory" },
    ],
    video: "manufacturing",
  },
  {
    slug: "distribution",
    label: "Distribution and trading",
    text: "Orders, stock, billing, credit and collections.",
    modules: [
      { label: "Order to cash", href: "/order-to-cash-software-india" },
      { label: "Sales and CRM", href: "/modules/crm" },
    ],
    video: "distribution",
  },
  {
    slug: "spare-parts-trading",
    label: "Automotive and spare parts",
    text: "Part numbers, dealer quotes, stock across branches and picking.",
    modules: [
      { label: "Inventory", href: "/modules/inventory" },
      { label: "Warehouse", href: "/modules/wms" },
    ],
    video: "distribution",
  },
  {
    slug: "warehousing",
    label: "Warehousing",
    text: "Goods in, bins, picking and dispatch.",
    modules: [
      { label: "Warehouse", href: "/modules/wms" },
      { label: "Inventory", href: "/modules/inventory" },
    ],
  },
  {
    slug: "stone-marble-tiles",
    label: "Marble, granite and tiles",
    text: "Enquiries, quotes, yard stock, loading and collections.",
    modules: [
      { label: "Sales and CRM", href: "/modules/crm" },
      { label: "Inventory", href: "/modules/inventory" },
    ],
  },
];

export type HubModuleIcon =
  | "erp" | "crm" | "orders" | "inventory" | "warehouse" | "procurement" | "production"
  | "finance" | "gst" | "hr" | "command" | "bi" | "zovi" | "export";
export const HUB_MODULES: readonly { label: string; href: string; icon: HubModuleIcon }[] = [
  { label: "ERP", href: "/product", icon: "erp" },
  { label: "CRM", href: "/modules/crm", icon: "crm" },
  { label: "Sales and orders", href: "/order-to-cash-software-india", icon: "orders" },
  { label: "Inventory", href: "/modules/inventory", icon: "inventory" },
  { label: "Warehouse", href: "/modules/wms", icon: "warehouse" },
  { label: "Procurement", href: "/modules/procurement", icon: "procurement" },
  { label: "Manufacturing, PPIC", href: "/ppic-software", icon: "production" },
  { label: "Finance, accounting", href: "/modules/finance", icon: "finance" },
  { label: "GST and invoicing", href: "/gst-billing-software-india", icon: "gst" },
  { label: "HR and payroll", href: "/modules/hrms", icon: "hr" },
  { label: "Command Center", href: "/command-center", icon: "command" },
  { label: "Business intelligence", href: "/modules/analytics", icon: "bi" },
  { label: "Zovi AI", href: "/whatsapp", icon: "zovi" },
  { label: "Export operations", href: "/modules/export", icon: "export" },
];

/** Lines from the sample conversation already published on /whatsapp (ZoviPhoneDemo). */
export const HUB_ZOVI = {
  headline: "Run your company from WhatsApp.",
  text: "Zovi answers from the figures recorded in Zoveto. Ask about cash, stock, orders and dues, or give work to your team. Nothing is sent or changed until you reply YES.",
  href: "/whatsapp",
  cta: "Meet Zovi",
  caption: "Sample conversation with a demo company",
  chat: [
    { from: "owner", text: "Plan" },
    {
      from: "zovi",
      text: "Today's to-dos, biggest impact first",
      list: [
        "Collect ₹3,72,992 overdue from 3 customers",
        "Get 3 stuck orders worth ₹7,50,980 out the door",
        "Win back 3 customers who stopped ordering",
      ],
    },
    { from: "owner", text: "1. Collect overdue" },
    { from: "zovi", text: "Drafted payment reminders for 3 customers. Send from your company number?" },
    { from: "owner", text: "YES" },
  ] as readonly { from: "owner" | "zovi"; text: string; list?: readonly string[] }[],
} as const;

export type HubResource = { label: string; text: string; href: string; /** Set for files in /public. */ file?: { type: "PDF"; size: string } };
export const HUB_RESOURCES: readonly { title: string; items: readonly HubResource[] }[] = [
  {
    title: "Decide",
    items: [
      { label: "Pricing and plans", text: "Current prices in rupees and dollars", href: "/pricing" },
      { label: "Comparison guides", text: "Zoveto beside Tally, Zoho, Odoo and others", href: "/compare" },
      { label: "Owner Dependency Index", text: "Score how much your company depends on you", href: "/owner-dependency-score" },
      { label: "Frequently asked questions", text: "Fit, rollout, data and support", href: "/faq" },
    ],
  },
  {
    title: "Move to Zoveto",
    items: [
      { label: "Moving from Tally", text: "What to bring across and in what order", href: "/migrate-from-tally" },
      { label: "Moving from Excel", text: "Clean the sheets before you import them", href: "/migrate-from-excel" },
      { label: "Implementation guide", text: "How onboarding runs, step by step", href: "/implementation" },
      {
        label: "ERP implementation checklist",
        text: "Print it for your project team",
        href: "/downloads/zoveto-erp-implementation-checklist.pdf",
        file: { type: "PDF", size: "107 KB" },
      },
    ],
  },
  {
    title: "Check us",
    items: [
      { label: "Company profile", text: "Registration, office, hours and profiles", href: "/company-facts" },
      { label: "Security", text: "Access, audit trail and data handling", href: "/security" },
      { label: "Service levels", text: "Support hours and response times", href: "/sla" },
      { label: "Excel templates", text: "Free stock, credit and dispatch workbooks", href: "/templates" },
    ],
  },
];

export const HUB_SOCIAL = [
  { id: "linkedin", label: "LinkedIn", href: LINKEDIN_COMPANY_URL },
  { id: "instagram", label: "Instagram", href: INSTAGRAM_URL },
  { id: "x", label: "X", href: TWITTER_URL },
  { id: "youtube", label: "YouTube", href: YOUTUBE_URL },
] as const;

export const HUB_LEGAL = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Cookie policy", href: "/cookie-policy" },
] as const;
