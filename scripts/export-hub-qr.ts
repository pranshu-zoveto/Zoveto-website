/**
 * Writes print files for hub campaigns without opening the dashboard.
 *   npm run hub:qr -- <output folder> [campaign ref ...]
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { DEFAULT_HUB_CAMPAIGNS, hubQrUrl, parseHubRef } from "@/lib/hub/campaigns";
import { QR_FORMATS, QR_PRESETS, qrFile, type QrPreset } from "@/lib/hub/qr";

/** Which size each standard campaign needs. Anything else gets every size. */
const FOR: Record<string, QrPreset[]> = {
  "business-card": ["visiting-card"],
  "founder-ceo": ["visiting-card"],
  "founder-cto": ["visiting-card"],
  "sales-team": ["visiting-card"],
  exhibition: ["standee"],
  brochure: ["brochure"],
  office: ["office"],
  presentation: ["presentation"],
};

async function main() {
  const [out, ...refs] = process.argv.slice(2);
  if (!out) throw new Error("Usage: npm run hub:qr -- <output folder> [campaign ref ...]");
  const list = refs.length ? refs : DEFAULT_HUB_CAMPAIGNS.map((c) => c.ref);
  for (const raw of list) {
    const ref = parseHubRef(raw);
    if (!ref) throw new Error(`Not a valid campaign code: ${raw}`);
    for (const preset of FOR[ref] ?? (Object.keys(QR_PRESETS) as QrPreset[])) {
      const dir = join(out, ref);
      mkdirSync(dir, { recursive: true });
      for (const format of QR_FORMATS) {
        writeFileSync(join(dir, `zoveto-hub-${ref}-${preset}.${format}`), (await qrFile(hubQrUrl(ref), preset, format)).body);
      }
    }
    console.log(hubQrUrl(ref));
  }
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});
