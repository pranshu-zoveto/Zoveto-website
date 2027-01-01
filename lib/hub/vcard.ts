/** Company contact card, vCard 3.0 (the version iOS and Android both import without surprises). */
import { LEAD_STAFF_INBOX } from "@/lib/lead-intake-mail";
import {
  LEGAL_ENTITY_LOCALITY,
  LEGAL_ENTITY_POSTAL_CODE,
  LEGAL_ENTITY_REGION,
  LEGAL_ENTITY_STREET,
} from "@/lib/legal-entity";
import { WHATSAPP_FLOAT_PHONE } from "@/lib/whatsapp-float";
import { canonicalUrl } from "@/lib/site";

const ORG = "Zoveto Technologies LLP";

/** RFC 2426: backslash, comma, semicolon and newline are escaped in text values. */
export function escapeVcardText(value: string): string {
  return value.replace(/\\/g, "\\\\").replace(/\r?\n/g, "\\n").replace(/,/g, "\\,").replace(/;/g, "\\;");
}

/** Lines longer than 75 octets continue on the next line, which starts with a space. */
export function foldVcardLine(line: string): string {
  const out: string[] = [];
  let current = "";
  let bytes = 0;
  for (const ch of line) {
    const size = Buffer.byteLength(ch, "utf8");
    if (bytes + size > 75) {
      out.push(current);
      current = " ";
      bytes = 1;
    }
    current += ch;
    bytes += size;
  }
  out.push(current);
  return out.join("\r\n");
}

export function buildCompanyVcard(photoJpegBase64?: string): string {
  const t = escapeVcardText;
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    "N:;Zoveto Technologies LLP;;;",
    `FN:${t(ORG)}`,
    `ORG:${t(ORG)}`,
    "X-ABShowAs:COMPANY",
    `TEL;TYPE=WORK,VOICE,PREF:+${WHATSAPP_FLOAT_PHONE}`,
    `EMAIL;TYPE=INTERNET,WORK,PREF:${LEAD_STAFF_INBOX}`,
    `URL;TYPE=WORK:${canonicalUrl("/")}`,
    `ADR;TYPE=WORK:;;${t(LEGAL_ENTITY_STREET)};${t(LEGAL_ENTITY_LOCALITY)};${t(LEGAL_ENTITY_REGION)};${LEGAL_ENTITY_POSTAL_CODE};India`,
    `NOTE:${t("One operating system for distributors, traders and manufacturers. Phone and WhatsApp, Mon to Fri, 10 AM to 7 PM IST.")}`,
    ...(photoJpegBase64 ? [`PHOTO;ENCODING=b;TYPE=JPEG:${photoJpegBase64}`] : []),
    "END:VCARD",
  ];
  return lines.map(foldVcardLine).join("\r\n") + "\r\n";
}
