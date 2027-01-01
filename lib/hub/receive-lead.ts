/**
 * Server side of the hub enquiry form, called by POST /api/leads. Same three destinations as every other
 * website lead (leads table, staff email, product CRM), plus stricter validation, the lead's campaign and
 * industry in their own columns, and a 24-hour duplicate check.
 */
import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { cosWebsiteContactHeaders, resolveCosApiBase, stripForbiddenCosContactFields } from "@/lib/cos-forward";
import { HUB_PATH, HUB_UTM_SOURCE } from "@/lib/hub/campaigns";
import { HUB_DUPLICATE_WINDOW_MS, hubLeadAsWebsiteLead, hubLeadIntent, parseHubLead } from "@/lib/hub/lead";
import type { DemoCompanyType } from "@/lib/demo-lead";
import { buildLeadSmtpPayload } from "@/lib/lead-intake-mail";
import { sendFormNotificationEmail } from "@/lib/server-mail";
import { canonicalUrl } from "@/lib/site";

const CRM_TIMEOUT_MS = 8000;
/** The leads dashboard filters on these fixed values. The exact industry stays in the lead's text. */
const CRM_COMPANY_TYPE: Record<string, DemoCompanyType> = {
  "cosmetics-fmcg": "FMCG / consumer goods",
  manufacturing: "Manufacturing",
  distribution: "Distribution",
  "spare-parts-trading": "Trading",
  "stone-marble-tiles": "Trading",
  warehousing: "Other",
};
const RECEIVED = "We have your details and will reply by email in business hours, Monday to Friday.";
const ALREADY = "We already have this enquiry from you today, so there is nothing more to send. We will reply by email.";

export async function receiveHubLead(body: Record<string, unknown>, referer: string | null) {
  const parsed = parseHubLead(body);
  if (!parsed.ok) return NextResponse.json({ message: parsed.message, field: parsed.field }, { status: 400 });
  const { lead } = parsed;
  const intent = hubLeadIntent(lead);

  let savedId: string | null = null;
  try {
    const earlier = await prisma.lead.findFirst({
      where: {
        email: lead.email,
        utmSource: HUB_UTM_SOURCE,
        intent: { startsWith: `Enquiry: ${lead.enquiryLabel}` },
        createdAt: { gte: new Date(Date.now() - HUB_DUPLICATE_WINDOW_MS) },
      },
      orderBy: { createdAt: "desc" },
      select: { id: true, intent: true },
    });
    if (earlier) {
      const isRepeat = !lead.message || (earlier.intent ?? "").includes(lead.message);
      if (isRepeat) return NextResponse.json({ id: earlier.id, message: ALREADY, duplicate: true });
      // Same person, same subject, something new to say: keep one lead and add to it.
      await prisma.lead.update({
        where: { id: earlier.id },
        data: { intent: `${earlier.intent ?? ""}\n\nAdded later: ${lead.message}`.slice(0, 10000) },
      });
      savedId = earlier.id;
    } else {
      const created = await prisma.lead.create({
        data: {
          name: lead.fullName,
          email: lead.email,
          company: lead.organization,
          phone: lead.phone,
          intent,
          companyType: lead.industry ? CRM_COMPANY_TYPE[lead.industry] ?? null : null,
          sourceUrl: canonicalUrl(HUB_PATH),
          referrer: referer?.slice(0, 500) || null,
          utmSource: HUB_UTM_SOURCE,
          utmMedium: lead.utmMedium,
          utmCampaign: lead.utmCampaign,
          utmContent: lead.enquiryType,
        },
        select: { id: true },
      });
      savedId = created.id;
    }
  } catch (err) {
    console.error("[hub] lead save failed", err);
  }

  const websiteLead = hubLeadAsWebsiteLead(lead);

  let emailed = false;
  const mail = buildLeadSmtpPayload(websiteLead);
  if (mail) {
    try {
      emailed = (await sendFormNotificationEmail({ ...mail, subject: `[Hub] ${lead.enquiryLabel}, ${lead.organization}`.replace(/[\r\n]+/g, " ") })).sent;
    } catch (err) {
      console.error("[hub] notification email failed", err);
    }
  }

  let forwarded = false;
  const crm = resolveCosApiBase();
  if (crm) {
    try {
      const res = await fetch(`${crm}/leads`, {
        method: "POST",
        headers: { "Content-Type": "application/json", ...cosWebsiteContactHeaders() },
        body: JSON.stringify(stripForbiddenCosContactFields(websiteLead)),
        signal: AbortSignal.timeout(CRM_TIMEOUT_MS),
      });
      forwarded = res.ok;
      if (!res.ok) console.error("[hub] CRM /leads returned", res.status);
    } catch (err) {
      console.error("[hub] CRM forward failed", err);
    }
  }

  if (!savedId && !emailed && !forwarded) {
    return NextResponse.json(
      { message: "Your enquiry was not received because of a problem on our side. Please call or WhatsApp us, or try again shortly." },
      { status: 502 },
    );
  }
  return NextResponse.json({ id: savedId ?? (emailed ? "email" : "crm"), message: RECEIVED });
}
