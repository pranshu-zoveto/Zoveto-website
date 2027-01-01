/**
 * Print-ready QR codes for hub campaigns (server and scripts only).
 * Pure black on white, 4-module quiet zone, no logo over the code. SVG and PDF are vector at real size.
 */
import QRCode from "qrcode";

export const QR_QUIET_MODULES = 4;
export const QR_FORMATS = ["svg", "png", "pdf"] as const;
export type QrFormat = (typeof QR_FORMATS)[number];

/** `mm` is the full width including the quiet zone. A code scans from roughly ten times its width away. */
export const QR_PRESETS = {
  "visiting-card": { label: "Visiting card", mm: 25, ecc: "M", png: 1200, note: "Scan from up to 25 cm" },
  brochure: { label: "Brochure", mm: 35, ecc: "Q", png: 1600, note: "Scan from up to 35 cm" },
  standee: { label: "Exhibition standee", mm: 180, ecc: "Q", png: 4000, note: "Scan from up to 1.8 m" },
  office: { label: "Office display", mm: 120, ecc: "Q", png: 3000, note: "Scan from up to 1.2 m" },
  presentation: { label: "Presentation slide", mm: 120, ecc: "Q", png: 2000, note: "Fill at least a quarter of the slide height" },
} as const;
export type QrPreset = keyof typeof QR_PRESETS;

export const isQrPreset = (v: unknown): v is QrPreset => typeof v === "string" && Object.prototype.hasOwnProperty.call(QR_PRESETS, v);
export const isQrFormat = (v: unknown): v is QrFormat => (QR_FORMATS as readonly unknown[]).includes(v);

type Matrix = { size: number; dark: (row: number, col: number) => boolean };

function matrix(text: string, preset: QrPreset): Matrix {
  const { modules } = QRCode.create(text, { errorCorrectionLevel: QR_PRESETS[preset].ecc });
  return { size: modules.size, dark: (r, c) => modules.get(r, c) === 1 };
}

/** Horizontal runs of dark modules, so there are no hairline gaps between neighbouring squares in print. */
function runs(m: Matrix): { x: number; y: number; w: number }[] {
  const out: { x: number; y: number; w: number }[] = [];
  for (let y = 0; y < m.size; y++) {
    for (let x = 0; x < m.size; x++) {
      if (!m.dark(y, x)) continue;
      let w = 1;
      while (x + w < m.size && m.dark(y, x + w)) w++;
      out.push({ x, y, w });
      x += w;
    }
  }
  return out;
}

export function qrSvg(text: string, preset: QrPreset): string {
  const m = matrix(text, preset);
  const q = QR_QUIET_MODULES;
  const total = m.size + q * 2;
  const { mm } = QR_PRESETS[preset];
  const d = runs(m).map((r) => `M${r.x + q} ${r.y + q}h${r.w}v1h-${r.w}z`).join("");
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="${mm}mm" height="${mm}mm" viewBox="0 0 ${total} ${total}" shape-rendering="crispEdges">` +
    `<rect width="${total}" height="${total}" fill="#fff"/><path d="${d}" fill="#000"/></svg>`
  );
}

/** Single-page vector PDF cut to the code's printed size, in 100% K so it stays sharp on a press. */
export function qrPdf(text: string, preset: QrPreset): Buffer {
  const m = matrix(text, preset);
  const q = QR_QUIET_MODULES;
  const total = m.size + q * 2;
  const pt = (QR_PRESETS[preset].mm * 72) / 25.4;
  const u = pt / total;
  const n = (v: number) => v.toFixed(4);
  const draw = runs(m)
    .map((r) => `${n((r.x + q) * u)} ${n(pt - (r.y + q + 1) * u)} ${n(r.w * u)} ${n(u)} re`)
    .join("\n");
  const content = `0 0 0 0 k\n0 0 ${n(pt)} ${n(pt)} re f\n0 0 0 1 k\n${draw}\nf\n`;
  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${n(pt)} ${n(pt)}] /TrimBox [0 0 ${n(pt)} ${n(pt)}] /Contents 4 0 R /Resources << >> >>`,
    `<< /Length ${content.length} >>\nstream\n${content}endstream`,
  ];
  let body = "%PDF-1.4\n";
  const offsets = objects.map((o, i) => {
    const at = body.length;
    body += `${i + 1} 0 obj\n${o}\nendobj\n`;
    return at;
  });
  const xref = body.length;
  body += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  body += offsets.map((o) => `${String(o).padStart(10, "0")} 00000 n \n`).join("");
  body += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
  return Buffer.from(body, "latin1");
}

/** Whole pixels per module, so edges are never blurred. Actual size is the nearest multiple under the target. */
export async function qrPng(text: string, preset: QrPreset): Promise<Buffer> {
  const p = QR_PRESETS[preset];
  const total = matrix(text, preset).size + QR_QUIET_MODULES * 2;
  return QRCode.toBuffer(text, {
    type: "png",
    errorCorrectionLevel: p.ecc,
    margin: QR_QUIET_MODULES,
    scale: Math.max(1, Math.floor(p.png / total)),
    color: { dark: "#000000ff", light: "#ffffffff" },
  });
}

export async function qrFile(text: string, preset: QrPreset, format: QrFormat): Promise<{ body: Buffer; type: string }> {
  if (format === "svg") return { body: Buffer.from(qrSvg(text, preset)), type: "image/svg+xml" };
  if (format === "pdf") return { body: qrPdf(text, preset), type: "application/pdf" };
  return { body: await qrPng(text, preset), type: "image/png" };
}
