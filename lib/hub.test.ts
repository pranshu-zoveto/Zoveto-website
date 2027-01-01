import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import {
  DEFAULT_HUB_CAMPAIGNS, HUB_INDUSTRY_KEYS, hubQrUrl, hubUtm, mergeHubCampaigns, parseHubAttribution, parseHubIndustry, parseHubRef,
} from "@/lib/hub/campaigns";
import {
  HUB_FILM, HUB_IDENTITY, HUB_INDUSTRIES, HUB_LEGAL, HUB_LINKS, HUB_META, HUB_MODULES, HUB_RESOURCES, HUB_SCREENS, HUB_SOCIAL, HUB_VIDEOS, HUB_ZOVI,
} from "@/lib/hub/content";
import { hubLeadAsWebsiteLead, hubLeadIntent, HUB_TRAP_FIELD, parseHubLead } from "@/lib/hub/lead";
import { QR_PRESETS, QR_QUIET_MODULES, qrFile, qrPdf, qrPng, qrSvg, type QrPreset } from "@/lib/hub/qr";
import { buildCompanyVcard, escapeVcardText } from "@/lib/hub/vcard";
import { buildLeadSmtpPayload } from "@/lib/lead-intake-mail";
import { COMPANY_FACTS } from "@/lib/company-facts";
import { getIndustryBySlug, PUBLIC_INDUSTRY_SLUGS } from "@/lib/industries";
import { modules } from "@/lib/modules";
import { buildSitemapEntries } from "@/lib/seo-sitemap";
import { TRIAL_CTA_LABEL } from "@/lib/marketing-cta";

const root = process.cwd();
const params = (q: string) => parseHubAttribution(new URLSearchParams(q));

function routeExists(href: string): boolean {
  const path = href.split(/[?#]/)[0]!;
  if (path === "/") return true;
  const industry = path.match(/^\/industries\/([^/]+)$/);
  if (industry) return Boolean(getIndustryBySlug(industry[1]!));
  const mod = path.match(/^\/modules\/([^/]+)$/);
  if (mod) return modules.some((m) => m.slug === mod[1]);
  if (/\.[a-z0-9]+$/.test(path) && existsSync(join(root, "public", path))) return true;
  return ["(marketing)", "(landing)"].some(
    (group) => existsSync(join(root, "app", group, path, "page.tsx")) || existsSync(join(root, "app", group, path, "route.ts")),
  );
}

test("every internal hub link opens a real page or file", () => {
  const hrefs = [
    HUB_LINKS.demo,
    HUB_LINKS.vcard,
    HUB_ZOVI.href,
    "/signup",
    ...HUB_SCREENS.map((s) => s.href),
    ...HUB_MODULES.map((m) => m.href),
    ...HUB_LEGAL.map((l) => l.href),
    ...HUB_INDUSTRIES.flatMap((i) => [`/industries/${i.slug}`, ...i.modules.map((m) => m.href)]),
    ...HUB_RESOURCES.flatMap((g) => g.items.map((i) => i.href)),
  ];
  for (const href of hrefs) assert.ok(routeExists(href), `dead hub link: ${href}`);
});

test("media files exist and stated sizes are right", () => {
  const size = (p: string) => statSync(join(root, "public", p)).size;
  for (const p of [HUB_FILM.src, HUB_FILM.poster, ...HUB_SCREENS.map((s) => s.src), ...HUB_VIDEOS.flatMap((v) => [v.src, v.poster])]) {
    assert.ok(size(p) > 0, p);
  }
  for (const v of HUB_VIDEOS) assert.ok(Math.abs(size(v.src) / 1024 / 1024 - parseFloat(v.size)) < 0.06, `${v.src} is not ${v.size}`);
  for (const item of HUB_RESOURCES.flatMap((g) => g.items)) {
    if (!item.file) continue;
    assert.ok(Math.abs(size(item.href) / 1024 - parseFloat(item.file.size)) < 1, `${item.href} is not ${item.file.size}`);
    assert.equal(readFileSync(join(root, "public", item.href)).subarray(0, 5).toString(), "%PDF-");
  }
  assert.ok(size(HUB_FILM.src) < 250 * 1024, "the film in the page must stay light");
});

test("all six live industries are listed once, with known videos", () => {
  assert.deepEqual([...HUB_INDUSTRIES.map((i) => i.slug)].sort(), [...PUBLIC_INDUSTRY_SLUGS].sort());
  for (const i of HUB_INDUSTRIES) if (i.video) assert.ok(HUB_VIDEOS.some((v) => v.id === i.video));
  for (const slug of Object.values(HUB_INDUSTRY_KEYS)) assert.ok(getIndustryBySlug(slug), slug);
});

test("trial wording matches the rest of the site", () => {
  const days = TRIAL_CTA_LABEL.match(/\d+-day/)![0];
  assert.ok(HUB_IDENTITY.trust.includes(days));
  assert.ok(COMPANY_FACTS.trial.includes(days));
});

test("campaign refs: accepted and refused", () => {
  for (const ok of ["business-card", "founder-cto", "expo2027", "a1", " Exhibition "]) assert.ok(parseHubRef(ok), ok);
  for (const bad of ["", "a", "-x", "x--y", "a_b", "a b", "<script>", "https://evil.com", "x".repeat(41), "9876543210", "cust-98765-43210", "é", null, 5, {}]) {
    assert.equal(parseHubRef(bad), null, String(bad));
  }
});

test("only generated codes count as QR scans", () => {
  assert.deepEqual(params("ref=exhibition&via=qr"), { ref: "exhibition", medium: "qr", industry: null });
  assert.equal(params("ref=exhibition").medium, "link");
  assert.equal(params("").medium, "direct");
  assert.equal(params("via=anything").medium, "direct");
  assert.equal(params("industry=fmcg").industry, "cosmetics-fmcg");
  assert.equal(parseHubIndustry("constructor"), null);
  assert.deepEqual(hubUtm(params("ref=office&via=qr")), { utm_source: "hub", utm_medium: "qr", utm_campaign: "office" });
});

test("QR address is always our own hub", () => {
  for (const c of DEFAULT_HUB_CAMPAIGNS) {
    const u = new URL(hubQrUrl(c.ref));
    assert.equal(u.pathname, "/hub");
    assert.deepEqual(params(u.search), { ref: c.ref, medium: "qr", industry: null });
  }
  assert.throws(() => hubQrUrl("https://evil.com"));
  assert.ok(!hubQrUrl("office", "nope").includes("industry"));
});

test("stored campaigns: bad JSON and bad rows never break the page", () => {
  assert.equal(mergeHubCampaigns("{not json").length, DEFAULT_HUB_CAMPAIGNS.length);
  const merged = mergeHubCampaigns(
    JSON.stringify([{ ref: "delhi-expo", label: "Delhi expo", industry: "fmcg" }, { ref: "BAD REF", label: "x" }, null, { ref: "no-label" }, { ref: "odd", label: "Odd", industry: "x" }]),
  );
  assert.deepEqual(merged.slice(DEFAULT_HUB_CAMPAIGNS.length), [
    { ref: "delhi-expo", label: "Delhi expo", industry: "fmcg" },
    { ref: "odd", label: "Odd" },
  ]);
});

test("QR files: every preset, every format", async () => {
  const url = hubQrUrl("business-card");
  for (const preset of Object.keys(QR_PRESETS) as QrPreset[]) {
    const svg = qrSvg(url, preset);
    assert.match(svg, new RegExp(`width="${QR_PRESETS[preset].mm}mm"`));
    assert.match(svg, new RegExp(`d="M${QR_QUIET_MODULES} ${QR_QUIET_MODULES}h7`), "quiet zone then finder pattern");
    const png = await qrPng(url, preset);
    const width = png.readUInt32BE(16);
    assert.ok(width > QR_PRESETS[preset].png * 0.9 && width <= QR_PRESETS[preset].png, `${preset} ${width}px`);
    const pdf = qrPdf(url, preset).toString("latin1");
    const xref = Number(pdf.match(/startxref\n(\d+)/)![1]);
    assert.equal(pdf.slice(xref, xref + 4), "xref");
    assert.equal((await qrFile(url, preset, "pdf")).type, "application/pdf");
  }
  const ui = readFileSync(join(root, "app/dashboard/(dashboard)/hub/components/CampaignManager.tsx"), "utf8");
  for (const p of Object.keys(QR_PRESETS)) assert.ok(ui.includes(`value: "${p}"`), `dashboard is missing ${p}`);
});

test("vCard is valid 3.0 with verified details", () => {
  const card = buildCompanyVcard("A".repeat(400));
  const lines = card.split("\r\n");
  assert.equal(lines[0], "BEGIN:VCARD");
  assert.equal(lines[1], "VERSION:3.0");
  assert.equal(lines.at(-2), "END:VCARD");
  for (const l of lines) assert.ok(Buffer.byteLength(l) <= 75, l);
  const flat = card.replace(/\r\n /g, "");
  assert.ok(flat.includes("FN:Zoveto Technologies LLP"));
  assert.ok(flat.includes("PREF:+919217380146"));
  assert.ok(flat.includes("PREF:info@zoveto.com"));
  assert.ok(flat.includes("ADR;TYPE=WORK:;;457A\\, Sector 15;Faridabad;Haryana;121007;India"));
  assert.equal(escapeVcardText("a,b;c\\d\ne"), "a\\,b\\;c\\\\d\\ne");
});

const good = { enquiryType: "sales", fullName: "Asha Rao", email: "Asha@Example.com", organization: "Rao Traders", consent: true };

test("enquiry validation", () => {
  const r = parseHubLead({ ...good, industry: "fmcg", hubRef: "exhibition", hubMedium: "qr", message: "Demo please" });
  assert.ok(r.ok);
  assert.equal(r.lead.email, "asha@example.com");
  assert.equal(r.lead.utmCampaign, "exhibition");
  assert.match(hubLeadIntent(r.lead), /^Enquiry: Zoveto for my company\nIndustry: cosmetics-fmcg\nMessage: Demo please\nSource: hub \/ qr \/ exhibition$/);

  const field = (patch: object) => {
    const x = parseHubLead({ ...good, ...patch });
    return x.ok ? "ok" : x.field;
  };
  assert.equal(field({ enquiryType: "other" }), "enquiryType");
  assert.equal(field({ fullName: " " }), "fullName");
  assert.equal(field({ email: "a@b" }), "email");
  assert.equal(field({ organization: "" }), "organization");
  assert.equal(field({ phone: "call me" }), "phone");
  assert.equal(field({ consent: "yes" }), "consent");
  assert.equal(field({ [HUB_TRAP_FIELD]: "x" }), null);
  const odd = parseHubLead({ ...good, hubRef: "<b>", hubMedium: "tv", industry: "x" });
  assert.ok(odd.ok && odd.lead.utmCampaign === null && odd.lead.utmMedium === "direct" && odd.lead.industry === null);
});

test("hub lead reuses the staff email and sends the CRM no unknown fields", () => {
  const r = parseHubLead({ ...good, phone: "+91 98765 43210" });
  assert.ok(r.ok);
  const body = hubLeadAsWebsiteLead(r.lead);
  assert.deepEqual(Object.keys(body).sort(), ["email", "fullName", "organization", "painPoint", "phone"]);
  assert.match(buildLeadSmtpPayload(body)!.text, /Zoveto for my company/);
});

test("WhatsApp links carry a message and go to the company number", () => {
  for (const href of [HUB_LINKS.whatsapp, HUB_LINKS.whatsappPlain]) {
    const u = new URL(href);
    assert.equal(u.origin + u.pathname, "https://wa.me/919217380146");
    assert.ok(u.searchParams.get("text")!.startsWith("Hi Zoveto team"));
  }
});

test("search: one canonical hub page, in the sitemap, with social links over https", () => {
  assert.equal(buildSitemapEntries().filter((e) => new URL(e.url).pathname === "/hub").length, 1);
  assert.ok(HUB_META.title.length <= 60 && HUB_META.description.length <= 160);
  for (const s of HUB_SOCIAL) assert.ok(s.href.startsWith("https://"));
});
