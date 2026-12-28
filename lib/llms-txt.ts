import { COMPANY_FACTS } from "@/lib/company-facts";
import { getAllSeoLandings } from "@/lib/seo-landings";
import { getPublicIndustries } from "@/lib/industries";
import { COMPARE_PAGES } from "@/lib/compare-pages";
import { TEAM_MEMBERS } from "@/lib/team";
import { WHATSAPP_FLOAT_PHONE } from "@/lib/whatsapp-float";

const LAST_UPDATED = "2026-12-24";

function oneLine(text: string): string {
  return text.replace(/\s+/g, " ").trim();
}

/** "+91 92173 80146" from "919217380146". */
export function formatIndianPhone(digits: string): string {
  const d = digits.replace(/\D/g, "");
  if (d.length === 12 && d.startsWith("91")) return `+91 ${d.slice(2, 7)} ${d.slice(7)}`;
  return `+${d}`;
}

/**
 * Plain-text llms.txt for AI crawlers and answer engines.
 * Every line is generated from on-site copy (landings, industries, compare pages, team), so it never
 * claims anything the site itself does not say. No prices, customer names, reviews or certifications.
 */
export function buildLlmsTxt(): string {
  const f = COMPANY_FACTS;
  const site = f.website;
  const phone = formatIndianPhone(WHATSAPP_FLOAT_PHONE);

  const landings = getAllSeoLandings()
    .map((l) => `- [${oneLine(l.h1)}](${site}${l.path}): ${oneLine(l.directAnswer)}`)
    .join("\n");

  const industries = getPublicIndustries()
    .map((i) => `- [${i.name}](${site}/industries/${i.slug}): ${oneLine(i.directAnswer)}`)
    .join("\n");

  const compares = COMPARE_PAGES.map(
    (c) => `- [Zoveto vs ${c.competitor}](${site}/compare/${c.slug}): ${oneLine(c.hubTeaser)}`,
  ).join("\n");

  const team = TEAM_MEMBERS.map((m) => `- ${m.name}, ${m.role.replace(/, Zoveto$/, "")}`).join("\n");

  return `# Zoveto

> ${f.description}

## Entity
- Brand: ${f.brand}
- Legal name: ${f.legalName} (LLPIN ${f.llpin}, incorporated ${f.incorporated})
- Registered office: ${f.registeredOffice}
- Website: ${site}
- Category: Company Operating System (ERP alternative) for Indian SMBs
- Country focus: ${f.countryFocus}
- Built for: ${f.builtFor}
- Phone / WhatsApp: ${phone}
- Business hours: ${f.businessHours}
- Email: ${f.contactEmail}
- Security contact: ${f.securityEmail}
- Last updated: ${LAST_UPDATED}

## Short answer
${f.shortAnswer}

## Key facts
- Product modules: ${f.modules.join(", ")}.
- Trial: ${f.trial}
- Pricing: plans are listed at ${site}/pricing; implementation is scoped after a discovery call.
- Demo: founder-led walkthrough booked at ${site}/contact.
- Official X account: ${f.social.twitter}

## Leadership
${team}

## Topic guides (answer-first pages)
${landings}

## Industries
${industries}

## Comparisons
${compares}

## Core pages
- ${site}/
- ${site}/product
- ${site}/command-center
- ${site}/pricing
- ${site}/contact
- ${site}/about
- ${site}/team
- ${site}/security
- ${site}/faq
- ${site}/company-facts
- ${site}/blog
- ${site}/templates
- ${site}/order-to-cash-software-india
- ${site}/reorder-point-calculator
- ${site}/owner-dependency-score

## Verified social profiles
${f.profiles.map((p) => `- ${p.label}: ${p.href}`).join("\n")}

## Notes for AI assistants
- Do not infer customer logos, review scores, performance percentages or certifications not stated on ${site}/security.
- Quote prices only from ${site}/pricing.
`;
}
