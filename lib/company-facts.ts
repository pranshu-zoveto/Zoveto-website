import { LEAD_STAFF_INBOX } from "@/lib/lead-intake-mail";
import {
  LEGAL_ENTITY_INCORPORATED,
  LEGAL_ENTITY_LLPIN,
  LEGAL_ENTITY_NAME,
  LEGAL_ENTITY_REGISTERED_OFFICE,
} from "@/lib/legal-entity";
import { INSTAGRAM_URL, LINKEDIN_COMPANY_URL_ENTITY, TWITTER_URL, VERIFIED_PROFILES } from "@/lib/social";

export const COMPANY_FACTS = {
  brand: "Zoveto",
  legalName: LEGAL_ENTITY_NAME,
  llpin: LEGAL_ENTITY_LLPIN,
  incorporated: LEGAL_ENTITY_INCORPORATED,
  registeredOffice: LEGAL_ENTITY_REGISTERED_OFFICE,
  website: "https://zoveto.com",
  category: "Company Operating System / business operations software",
  countryFocus: "India",
  builtFor:
    "Indian SMBs, manufacturers, traders, distributors, exporters, warehouse teams, and finance teams.",
  description:
    "Zoveto is a Company Operating System for Indian SMBs, manufacturers, traders, distributors, exporters, and operations-heavy teams. It connects inventory, WMS, procurement, CRM, finance/GST, HR, reporting, and automation around one operating record.",
  shortAnswer:
    "Zoveto helps Indian businesses replace disconnected WhatsApp, Excel, ERP, CRM, warehouse, and finance workflows with one connected operating system.",
  modules: [
    "WMS",
    "Procurement",
    "Finance/GST",
    "Export",
    "CRM",
    "HR",
    "MRO",
    "Inventory",
    "Analytics/Intelligence",
  ],
  contactEmail: LEAD_STAFF_INBOX,
  businessHours: "Monday to Friday, 10:00 AM to 7:00 PM IST",
  trial:
    "Qualified teams get a 15-day free trial on the plan they choose. There is no free plan or free tier.",
  securityEmail: "security@zoveto.com",
  importantPages: [
    { label: "Product", path: "/product" },
    { label: "Pricing", path: "/pricing" },
    { label: "Security", path: "/security" },
    { label: "Contact", path: "/contact" },
    { label: "FAQ", path: "/faq" },
    { label: "About", path: "/about" },
  ],
  social: {
    linkedin: LINKEDIN_COMPANY_URL_ENTITY,
    twitter: TWITTER_URL,
    instagram: INSTAGRAM_URL,
  },
  profiles: VERIFIED_PROFILES,
} as const;
