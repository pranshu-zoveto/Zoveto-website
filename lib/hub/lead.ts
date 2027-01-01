/** Hub enquiry contract, shared by the form (client) and POST /api/leads (server). No Node or Prisma imports. */
import { parseHubIndustry, parseHubRef, HUB_UTM_SOURCE } from "@/lib/hub/campaigns";

export const HUB_ENQUIRY_TYPES = [
  { value: "sales", label: "Zoveto for my company" },
  { value: "channel-partner", label: "Channel partnership" },
  { value: "reseller", label: "Reselling Zoveto" },
  { value: "international", label: "Business outside India" },
  { value: "technology", label: "Technology partnership" },
  { value: "investor", label: "Investor enquiry" },
  { value: "support", label: "Help for an existing customer" },
] as const;
export type HubEnquiryType = (typeof HUB_ENQUIRY_TYPES)[number]["value"];

/** Hidden field. People never see it; form-filling bots complete it. */
export const HUB_TRAP_FIELD = "fax_extension";
export const HUB_DUPLICATE_WINDOW_MS = 24 * 60 * 60 * 1000;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const text = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export type HubLead = {
  enquiryType: HubEnquiryType;
  enquiryLabel: string;
  fullName: string;
  email: string;
  organization: string;
  phone: string | null;
  industry: string | null;
  message: string | null;
  utmMedium: string;
  utmCampaign: string | null;
};

export type HubLeadResult = { ok: true; lead: HubLead } | { ok: false; field: string | null; message: string };

/** True when a /api/leads body came from the hub form. */
export function isHubLeadBody(body: Record<string, unknown>): boolean {
  return typeof body.enquiryType === "string";
}

export function parseHubLead(body: Record<string, unknown>): HubLeadResult {
  const fail = (field: string | null, message: string): HubLeadResult => ({ ok: false, field, message });
  if (text(body[HUB_TRAP_FIELD], 50)) return fail(null, "We could not accept this form. Please call or WhatsApp us instead.");

  const type = HUB_ENQUIRY_TYPES.find((t) => t.value === body.enquiryType);
  if (!type) return fail("enquiryType", "Choose what your enquiry is about.");
  const fullName = text(body.fullName, 200);
  if (fullName.length < 2) return fail("fullName", "Enter your name.");
  const email = text(body.email, 254).toLowerCase();
  if (!EMAIL.test(email)) return fail("email", "Enter a valid email, like name@company.com.");
  const organization = text(body.organization, 200);
  if (organization.length < 2) return fail("organization", "Enter your company name.");
  const phone = text(body.phone, 40);
  if (phone && !/^[+()\d\s.-]{7,40}$/.test(phone)) return fail("phone", "Enter a valid phone number, or leave it empty.");
  if (body.consent !== true) return fail("consent", "Tick the box so we can reply to you.");

  const medium = body.hubMedium === "qr" || body.hubMedium === "link" ? body.hubMedium : "direct";
  return {
    ok: true,
    lead: {
      enquiryType: type.value,
      enquiryLabel: type.label,
      fullName,
      email,
      organization,
      phone: phone || null,
      industry: parseHubIndustry(body.industry),
      message: text(body.message, 4000) || null,
      utmMedium: medium,
      utmCampaign: parseHubRef(body.hubRef),
    },
  };
}

/** Plain text kept on the lead row, in the staff email and in the product CRM. */
export function hubLeadIntent(lead: HubLead): string {
  return [
    `Enquiry: ${lead.enquiryLabel}`,
    lead.industry ? `Industry: ${lead.industry}` : "",
    lead.message ? `Message: ${lead.message}` : "",
    `Source: ${HUB_UTM_SOURCE} / ${lead.utmMedium}${lead.utmCampaign ? ` / ${lead.utmCampaign}` : ""}`,
  ]
    .filter(Boolean)
    .join("\n");
}

/** The body the existing mail and CRM code already understands. */
export function hubLeadAsWebsiteLead(lead: HubLead): Record<string, unknown> {
  return {
    fullName: lead.fullName,
    email: lead.email,
    organization: lead.organization,
    ...(lead.phone ? { phone: lead.phone } : {}),
    painPoint: hubLeadIntent(lead),
  };
}
