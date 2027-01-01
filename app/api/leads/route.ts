import { NextResponse } from "next/server";
import {
  cosWebsiteContactHeaders,
  resolveCosApiBase,
  stripForbiddenCosContactFields,
} from "@/lib/cos-forward";
import { buildLeadSmtpPayload } from "@/lib/lead-intake-mail";
import { sendFormNotificationEmail } from "@/lib/server-mail";
import prisma from "@/lib/db";
import { isHubLeadBody } from "@/lib/hub/lead";
import { receiveHubLead } from "@/lib/hub/receive-lead";

const COS_FORWARD_TIMEOUT_MS = 8000;

function str(o: Record<string, unknown>, ...keys: string[]): string | null {
  for (const k of keys) {
    const v = o[k];
    if (typeof v === "string" && v.trim()) return v.trim();
  }
  return null;
}

/**
 * Website lead capture (footer newsletter, lead forms).
 * Every lead goes to three places, each best-effort and independent:
 *   1. the website leads table,
 *   2. an email to the lead inboxes (info@ and admin@),
 *   3. the product CRM (COS POST /api/leads), as before the apex moved off the EC2 proxy.
 * The request fails only when none of the three accepted it.
 */
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(await req.text());
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) throw new Error("not an object");
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ message: "Invalid request body." }, { status: 400 });
  }

  if (isHubLeadBody(body)) return receiveHubLead(body, req.headers.get("referer"));

  const email = str(body, "email");
  if (!email || !email.includes("@")) {
    return NextResponse.json({ message: "A valid email is required." }, { status: 400 });
  }
  const name = (str(body, "fullName", "firstName", "name") ?? "Unknown").slice(0, 200);
  const company = str(body, "company", "organization")?.slice(0, 200) ?? null;
  const intent = str(body, "painPoint", "message", "intent")?.slice(0, 10000) ?? null;

  let saved = false;
  try {
    await prisma.lead.create({
      data: {
        name,
        email,
        company,
        intent,
        referrer: req.headers.get("referer")?.slice(0, 500) || null,
      },
    });
    saved = true;
  } catch (err) {
    console.error("[leads] lead save failed", err);
  }

  let emailed = false;
  const smtpPayload = buildLeadSmtpPayload(body);
  if (smtpPayload) {
    try {
      const result = await sendFormNotificationEmail({
        subject: smtpPayload.subject,
        replyTo: smtpPayload.replyTo,
        text: smtpPayload.text,
      });
      emailed = result.sent;
    } catch (err) {
      console.error("[leads] notification email failed", err);
    }
  }

  let forwarded = false;
  let cosId: unknown;
  const cosBase = resolveCosApiBase();
  if (cosBase) {
    try {
      const res = await fetch(`${cosBase}/leads`, {
        method: "POST",
        headers: { "Content-Type": "application/json", ...cosWebsiteContactHeaders() },
        body: JSON.stringify(stripForbiddenCosContactFields(body)),
        signal: AbortSignal.timeout(COS_FORWARD_TIMEOUT_MS),
      });
      forwarded = res.ok;
      if (res.ok) {
        const data: unknown = await res.json().catch(() => null);
        if (typeof data === "object" && data !== null && "id" in data) cosId = (data as Record<string, unknown>).id;
      } else {
        console.error("[leads] COS /leads returned", res.status);
      }
    } catch (err) {
      console.error("[leads] COS /leads forward failed", err);
    }
  }

  if (!saved && !emailed && !forwarded) {
    return NextResponse.json(
      { message: "Lead submission failed. Please try again or email info@zoveto.com." },
      { status: 502 },
    );
  }

  return NextResponse.json(
    {
      id: cosId ?? `db:${Date.now()}`,
      message: "Thanks, we received your details. Our team will get back to you shortly.",
    },
    { status: 200 },
  );
}
