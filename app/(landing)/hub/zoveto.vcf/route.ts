import { readFileSync } from "node:fs";
import { join } from "node:path";
import { buildCompanyVcard } from "@/lib/hub/vcard";

/** Built once at deploy time, so the logo is read from disk then and never on a request. */
export const dynamic = "force-static";

export function GET() {
  const photo = readFileSync(join(process.cwd(), "public", "hub", "contact-photo.jpg")).toString("base64");
  return new Response(buildCompanyVcard(photo), {
    headers: {
      "Content-Type": "text/vcard; charset=utf-8",
      // inline: iOS opens its contact sheet straight away; Android downloads it either way.
      "Content-Disposition": 'inline; filename="zoveto.vcf"',
      "Cache-Control": "public, max-age=3600",
    },
  });
}
