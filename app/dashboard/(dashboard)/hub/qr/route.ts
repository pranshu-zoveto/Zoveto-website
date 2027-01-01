import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { hubQrUrl, parseHubRef } from "@/lib/hub/campaigns";
import { isQrFormat, isQrPreset, qrFile } from "@/lib/hub/qr";

export const dynamic = "force-dynamic";

/** GET /dashboard/hub/qr?ref=exhibition&preset=standee&format=pdf. Staff only; always encodes our own /hub address. */
export async function GET(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user) return new Response("Unauthorized", { status: 401 });

  const q = new URL(req.url).searchParams;
  const ref = parseHubRef(q.get("ref"));
  const preset = q.get("preset");
  const format = q.get("format");
  if (!ref || !isQrPreset(preset) || !isQrFormat(format)) return new Response("Invalid QR request", { status: 400 });

  const { body, type } = await qrFile(hubQrUrl(ref, q.get("industry")), preset, format);
  const show = q.get("show") === "1" && format === "svg";
  return new Response(new Uint8Array(body), {
    headers: {
      "Content-Type": type,
      "Content-Disposition": `${show ? "inline" : "attachment"}; filename="zoveto-hub-${ref}-${preset}.${format}"`,
      "Cache-Control": "private, no-store",
    },
  });
}
