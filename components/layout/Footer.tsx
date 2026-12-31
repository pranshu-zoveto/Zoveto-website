import React from "react";
import Link from "next/link";
import FooterNewsletter from "@/components/layout/FooterNewsletter";
import { INSTAGRAM_URL, LINKEDIN_COMPANY_URL, TWITTER_URL } from "@/lib/social";
import { EARLY_ACCESS_CTA_HREF, EARLY_ACCESS_CTA_LABEL } from "@/lib/marketing-cta";
import { LEGAL_ENTITY_LLPIN, LEGAL_ENTITY_NAME, LEGAL_ENTITY_REGISTERED_OFFICE } from "@/lib/legal-entity";
import { cn } from "@/lib/utils";
import { CONTACT_PHONE_TEL, getContactPhoneDisplay } from "@/lib/whatsapp-float";
import { LEAD_STAFF_INBOX } from "@/lib/lead-intake-mail";

const LINK_COLS: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Product",
    links: [
      { label: "Pricing", href: "/pricing" },
      { label: "Modules", href: "/product" },
      { label: "Zovi on WhatsApp", href: "/whatsapp" },
      { label: "Command Center", href: "/command-center" },
      { label: "Zoveto Vision", href: "/vision" },
      { label: "How it works", href: "/system" },
      { label: "Implementation", href: "/implementation" },
      { label: "Compare", href: "/compare" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "Company OS", href: "/company-operating-system-india" },
      { label: "Tally alternative", href: "/tally-alternative-india" },
      { label: "Order to cash software", href: "/order-to-cash-software-india" },
      { label: "Manufacturing", href: "/industries/manufacturing" },
      { label: "Cosmetics & FMCG", href: "/industries/cosmetics-fmcg" },
      { label: "PPIC software", href: "/ppic-software" },
      { label: "Auto parts traders", href: "/industries/spare-parts-trading" },
      { label: "Procurement", href: "/modules/procurement" },
      { label: "Export operations", href: "/modules/export" },
      { label: "All solutions", href: "/directory" },
    ],
  },
  {
    title: "Software",
    links: [
      { label: "ERP for distributors", href: "/erp-software-distributors-india" },
      { label: "ERP for MSME distributors", href: "/blog/erp-for-msme-distributors-india" },
      { label: "Small business ERP", href: "/erp-software-small-business-india" },
      { label: "Inventory software", href: "/inventory-management-software-india" },
      { label: "Warehouse (WMS)", href: "/warehouse-management-system-india" },
      { label: "GST billing software", href: "/gst-billing-software-india" },
      { label: "B2B CRM software", href: "/crm-software-india" },
      { label: "HR & payroll software", href: "/hr-payroll-software-india" },
      { label: "AI automation", href: "/ai-business-automation-india" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Blog", href: "/blog" },
      { label: "FAQ", href: "/faq" },
      { label: "Company facts", href: "/company-facts" },
      { label: "Migrate from Tally", href: "/migrate-from-tally" },
      { label: "Migrate from Excel", href: "/migrate-from-excel" },
      { label: "Migrate from Zoho", href: "/migrate-from-zoho" },
      { label: "Reorder calculator", href: "/reorder-point-calculator" },
      { label: "Excel templates", href: "/templates" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Team", href: "/team" },
      { label: "Careers", href: "/careers" },
      { label: "Security", href: "/security" },
      { label: EARLY_ACCESS_CTA_LABEL, href: EARLY_ACCESS_CTA_HREF },
      { label: "LinkedIn", href: LINKEDIN_COMPANY_URL },
      { label: "Instagram", href: INSTAGRAM_URL },
      ...(TWITTER_URL ? [{ label: "X", href: TWITTER_URL }] : []),
    ],
  },
];

/** Legal pages: a single quiet row at the bottom instead of a tall column. */
const LEGAL_LINKS: { label: string; href: string }[] = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "MSA", href: "/msa" },
  { label: "SLA", href: "/sla" },
  { label: "DPA", href: "/dpa" },
  { label: "Acceptable use", href: "/acceptable-use" },
  { label: "Cookie policy", href: "/cookie-policy" },
  { label: "Subprocessors", href: "/subprocessors" },
];

const colLabel = "mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted";
const linkClass =
  "text-[13.5px] leading-5 text-foreground/75 transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue/30 focus-visible:ring-offset-2 focus-visible:ring-offset-background";
const externalProps = (href: string) =>
  href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {};

/** Site-wide editorial footer (newsletter, link grid, mega wordmark). */
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-muted/25 pb-[calc(4.5rem+env(safe-area-inset-bottom,0px))] text-foreground md:pb-0">
      <div className="container mx-auto max-w-content px-4 pt-12 sm:px-6 md:pt-14">
        <div className="grid gap-10 xl:grid-cols-[minmax(0,16rem)_minmax(0,1fr)] xl:gap-12">
          <div className="min-w-0">
            <div className="hidden sm:block">
              <FooterNewsletter inputId="site-footer-newsletter-email" variant="editorial" />
            </div>
            <p className="mt-6 text-[13.5px] leading-relaxed text-muted">
              Software for teams that need clean records before the day ends.
            </p>
            <address className="mt-4 flex flex-col gap-1 text-[13.5px] not-italic leading-relaxed text-muted">
              <a href={CONTACT_PHONE_TEL} className="font-medium text-foreground hover:text-foreground/80 md:min-h-0">
                {getContactPhoneDisplay()}
              </a>
              <a href={`mailto:${LEAD_STAFF_INBOX}`} className="hover:text-foreground md:min-h-0">
                {LEAD_STAFF_INBOX}
              </a>
              <span>Mon–Fri, 10:00 AM–7:00 PM IST</span>
            </address>
          </div>

          <nav
            aria-label="Footer"
            className="grid min-w-0 grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:grid-cols-5 lg:gap-x-6"
          >
            {LINK_COLS.map((col) => (
              <div key={col.title} className="min-w-0">
                <p className={colLabel}>{col.title}</p>
                <ul className="flex flex-col gap-2">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link href={link.href} className={linkClass} {...externalProps(link.href)}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex">
          <a
            href="https://techproductindia.com/product/zoveto?ref=badge"
            target="_blank"
            rel="noopener"
            className="inline-flex max-w-full rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue/30 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://techproductindia.com/api/badge/zoveto?type=featured&theme=light"
              alt="Zoveto on TechProductIndia"
              width={250}
              height={54}
              loading="lazy"
              className="h-auto max-w-full"
            />
          </a>
        </div>

        <div className="mt-6 flex flex-col gap-3 border-t border-border/70 pt-5 text-[12px] text-muted md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {LEGAL_ENTITY_NAME}. LLPIN {LEGAL_ENTITY_LLPIN}. Registered office: {LEGAL_ENTITY_REGISTERED_OFFICE}.
            All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-x-4 gap-y-1.5" aria-label="Legal">
            {LEGAL_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition-colors hover:text-foreground">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-mega-wordmark relative mt-6 overflow-hidden pb-1 pt-4 md:mt-8 md:pb-2 md:pt-6">
          <p
            className={cn(
              "pointer-events-none select-none flex items-baseline justify-center gap-[0.12em]",
              "text-center font-bold uppercase leading-[0.8] tracking-[-0.05em]",
            )}
            style={{ fontSize: "clamp(2rem, 9vw, 6rem)" }}
            aria-hidden
          >
            <span className="text-[#000000]">ZOVETO</span>
            <span
              className={cn(
                "inline-block shrink-0 rounded-full bg-blue shadow-[0_0_0_0.045em_rgba(0,113,227,0.18)]",
                "h-[0.28em] w-[0.28em] min-h-[12px] min-w-[12px]",
                "max-h-[0.52em] max-w-[0.52em]",
                "translate-y-[-0.44em]",
              )}
            />
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
