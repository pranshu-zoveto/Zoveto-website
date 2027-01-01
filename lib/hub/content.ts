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

export const HUB_META = {
  title: "Zoveto Business Hub | Explore, Connect and Book a Demo",
  description:
    "Sales, stock, buying, production, billing and staff on one system. See the product and the price, book a demo, or save our contact.",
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
  headline: "Run your whole company on one system.",
  description:
    "Sales, stock, buying, production, billing and staff, all in one place. Built for distributors, traders and manufacturers.",
  tagline: "Where system becomes one.",
} as const;

/** A real screen recording of the demo company. Cut by motion/hub/recording.py, which prints the caption times. */
export const HUB_FILM = {
  src: "/hub/film/product-close.mp4",
  poster: "/hub/film/product-close.webp",
  width: 1080,
  height: 680,
  captions: [
    [0, "One dashboard"],
    [3.7, "Your people"],
    [6.4, "Your production"],
    [9.6, "Every batch"],
    [12, "Every order"],
    [14.4, "Order to invoice"],
    [18.3, "Light mode"],
    [20.6, "Dark mode"],
  ] as readonly (readonly [number, string])[],
  /** Same content in words, for screen readers and anyone who can't play video. */
  alt: "Screen recording of Zoveto. It opens on the dashboard, then shows people by department, the production workspace, the batch list, the order list, one order followed from confirmed to invoiced, and the switch from light to dark mode.",
} as const;

export type HubVideo = { id: string; title: string; text: string; src: string; poster: string; width: number; height: number; size: string };
export const HUB_VIDEOS: readonly HubVideo[] = [
  {
    id: "product",
    title: "Zoveto, on screen",
    text: "A real recording of the product.",
    src: "/hub/film/product-whole.mp4",
    poster: "/hub/film/product-whole.webp",
    width: 1600,
    height: 774,
    size: "1.5 MB",
  },
];

/** What a customer gets, in the words an owner would use. Every line is covered by the page it opens. */
export const HUB_OFFER: readonly { label: string; text: string; href: string }[] = [
  { label: "Sales", text: "Enquiries, quotes, orders and follow-ups.", href: "/modules/crm" },
  { label: "Stock", text: "What you have, where it is, what to reorder.", href: "/modules/inventory" },
  { label: "Buying", text: "Requests, purchase orders, goods received.", href: "/modules/procurement" },
  { label: "Production", text: "Plans, batches, quality and shortages.", href: "/ppic-software" },
  { label: "Billing and accounts", text: "GST invoices, dues, payments and books.", href: "/modules/finance" },
  { label: "Staff", text: "Attendance, leave and payroll.", href: "/modules/hrms" },
  { label: "Zovi, on WhatsApp", text: "Ask about cash, stock or dues in chat.", href: "/whatsapp" },
];

export const HUB_INDUSTRIES: readonly { slug: HubIndustrySlug; label: string }[] = [
  { slug: "cosmetics-fmcg", label: "FMCG and cosmetics" },
  { slug: "manufacturing", label: "Manufacturing" },
  { slug: "distribution", label: "Distribution and trading" },
  { slug: "spare-parts-trading", label: "Auto and spare parts" },
  { slug: "warehousing", label: "Warehousing" },
  { slug: "stone-marble-tiles", label: "Marble and tiles" },
];

export const HUB_MORE = [
  { label: "Common questions", href: "/faq" },
  { label: "Security", href: "/security" },
  { label: "Moving from Tally", href: "/migrate-from-tally" },
  { label: "Compare with others", href: "/compare" },
  { label: "Company profile", href: "/company-facts" },
  { label: "Website", href: "/" },
] as const;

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
