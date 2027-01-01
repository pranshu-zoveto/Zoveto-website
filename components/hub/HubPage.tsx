import type { ReactNode } from "react";
import Image from "next/image";
import {
  ArrowRight, ArrowUpRight, CalendarDays, ChevronDown, CirclePlay, Clock, Compass, Download, FileText, Globe, Mail,
  MapPin, MonitorSmartphone, Phone, Tag, UserPlus, type LucideIcon,
} from "lucide-react";
import { BrandDotWordmark } from "@/components/brand/BrandDotWordmark";
import { BrandIcon } from "@/components/brand/BrandLogos";
import { HubCookieButton } from "@/components/hub/HubCookieButton";
import { HubEnquiryForm } from "@/components/hub/HubEnquiryForm";
import { HubFilm } from "@/components/hub/HubFilm";
import { MODULE_ICONS, SOCIAL_ICONS, WhatsAppIcon } from "@/components/hub/HubIcons";
import { HubRuntime } from "@/components/hub/HubRuntime";
import { HubScreens } from "@/components/hub/HubScreens";
import { HubShareButton } from "@/components/hub/HubShareButton";
import { HubVideoHost } from "@/components/hub/HubVideoHost";
import { COMPANY_FACTS } from "@/lib/company-facts";
import { HUB_PATH } from "@/lib/hub/campaigns";
import {
  HUB_CONTACT, HUB_FILM, HUB_IDENTITY, HUB_INDUSTRIES, HUB_LEGAL, HUB_LINKS, HUB_MODULES, HUB_RESOURCES, HUB_SECTIONS,
  HUB_SOCIAL, HUB_VIDEOS, HUB_ZOVI,
} from "@/lib/hub/content";
import { getIndustryBySlug } from "@/lib/industries";
import { LEGAL_ENTITY_NAME } from "@/lib/legal-entity";
import { VIEW_PRICING_CTA_HREF } from "@/lib/marketing-cta";
import { canonicalUrl } from "@/lib/site";
import { TEAM_MEMBERS, teamLinkedInSmartPath } from "@/lib/team";
import { cn } from "@/lib/utils";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

function Section({ id, title, text, children, className }: { id: string; title: string; text?: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn("scroll-mt-4 border-t border-border py-10 lg:py-16", className)}>
      <h2 id={`${id}-title`} className="text-balance text-[26px] font-semibold leading-tight tracking-[-0.025em] text-foreground lg:text-[30px]">
        {title}
      </h2>
      {text ? <p className="mt-2 max-w-[56ch] text-base text-muted">{text}</p> : null}
      <div className="mt-6">{children}</div>
    </section>
  );
}

function QuickLink({ href, icon: Icon, label, event, eventLabel, video }: { href: string; icon: LucideIcon; label: string; event?: string; eventLabel?: string; video?: string }) {
  return (
    <li className="border-b border-border odd:border-r [&:nth-last-child(-n+2)]:border-b-0">
      <a
        href={href}
        data-hub-event={event}
        data-hub-label={eventLabel}
        data-hub-video={video}
        className="flex min-h-[52px] items-center gap-2.5 whitespace-nowrap px-3.5 text-[15px] font-medium leading-tight max-[359px]:gap-1.5 max-[359px]:px-2 max-[359px]:text-[13px] text-foreground transition-colors duration-150 hover:bg-surface active:bg-surface-hover"
      >
        <Icon size={18} strokeWidth={1.75} className="shrink-0 text-muted" aria-hidden />
        {label}
      </a>
    </li>
  );
}

function Identity() {
  const secondary =
    "flex min-h-[50px] items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-border bg-card px-2 text-[15px] font-semibold max-[359px]:gap-1.5 max-[359px]:text-[13.5px] text-foreground transition-colors duration-150 hover:bg-surface active:bg-surface-hover";
  return (
    <div className="md:max-lg:grid md:max-lg:grid-cols-2 md:max-lg:items-end">
      <div className="px-5 pt-5 lg:px-0 lg:pt-8">
        <h1 className="text-balance text-[34px] font-semibold leading-[1.06] tracking-[-0.035em] text-foreground lg:text-[40px]">
          {HUB_IDENTITY.headline}
        </h1>
        <p className="mt-3 text-[15px] leading-[1.5] text-muted lg:text-base">{HUB_IDENTITY.description}</p>

        <div id="hub-actions" className="mt-5">
          <a
            href={HUB_LINKS.demo}
            data-hub-event="demo_booking_click"
            data-hub-label="top"
            className="flex min-h-[54px] items-center justify-center gap-2 rounded-xl bg-blue px-5 text-base font-semibold text-white transition-colors duration-150 hover:bg-[var(--blue-active)]"
          >
            <CalendarDays size={19} aria-hidden /> Book a personalised demo
          </a>
          <div className="mt-2.5 grid grid-cols-2 gap-2.5">
            <a href={HUB_LINKS.whatsappPlain} {...ext} data-hub-whatsapp data-hub-event="whatsapp_click" data-hub-label="top" className={secondary}>
              <WhatsAppIcon className="h-[18px] w-[18px] shrink-0 text-[#25D366]" /> Chat with sales
            </a>
            <a href={HUB_LINKS.vcard} data-hub-event="vcard_download" data-hub-label="top" className={secondary}>
              <UserPlus size={18} aria-hidden /> Save contact
            </a>
          </div>
        </div>
      </div>

      <nav aria-label="Quick links" className="px-5 pt-5 lg:px-0">
        <ul className="grid grid-cols-2 overflow-hidden rounded-xl border border-border">
          <QuickLink href="#product" icon={Compass} label="Explore product" event="product_explore" eventLabel="quick_link" />
          <QuickLink href={HUB_VIDEOS[0]!.src} icon={CirclePlay} label="Watch demo" video={HUB_VIDEOS[0]!.id} />
          <QuickLink href={VIEW_PRICING_CTA_HREF} icon={Tag} label="View pricing" event="pricing_click" eventLabel="quick_link" />
          <QuickLink href="/signup" icon={MonitorSmartphone} label="Start free trial" event="trial_click" />
          <QuickLink href="#resources" icon={FileText} label="Resources" />
          <QuickLink href="/" icon={Globe} label="Visit website" event="website_click" />
        </ul>
        <p className="mt-3 text-sm text-muted">{HUB_IDENTITY.trust}</p>
      </nav>
    </div>
  );
}

function Industries() {
  return (
    <div className="border-t border-border">
      {HUB_INDUSTRIES.map((item) => {
        const page = getIndustryBySlug(item.slug);
        if (!page) return null;
        return (
          <details key={item.slug} name="hub-industry" data-industry={item.slug} className="group border-b border-border last:border-b-0">
            <summary className="flex min-h-[72px] cursor-pointer items-center justify-between gap-4 py-3">
              <span>
                <span className="block text-[17px] font-semibold leading-snug tracking-[-0.01em] text-foreground">{item.label}</span>
                <span className="block text-[15px] leading-snug text-muted">{item.text}</span>
              </span>
              <ChevronDown size={20} className="shrink-0 text-muted transition-transform duration-150 group-open:rotate-180" aria-hidden />
            </summary>
            <div className="pb-6">
              <ul className="grid gap-x-6 gap-y-1.5 border-l-2 border-blue pl-4 sm:grid-cols-2">
                {page.homepageFeatures.map((point) => (
                  <li key={point} className="text-[15px] leading-snug text-foreground">
                    {point}
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap items-center gap-x-5">
                <a
                  href={`/industries/${item.slug}`}
                  data-hub-event="resource_open"
                  data-hub-label={`industry_${item.slug}`}
                  className="inline-flex h-11 items-center gap-1.5 text-[15px] font-semibold text-blue hover:text-blue-hover"
                >
                  See how it works <ArrowRight size={16} aria-hidden />
                </a>
                {item.video ? (
                  <a
                    href={HUB_VIDEOS.find((v) => v.id === item.video)!.src}
                    data-hub-video={item.video}
                    className="inline-flex h-11 items-center text-[15px] font-medium text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground"
                  >
                    Watch the demo
                  </a>
                ) : null}
                {item.modules.map((m) => (
                  <a
                    key={m.href}
                    href={m.href}
                    data-hub-event="product_explore"
                    data-hub-label={m.href}
                    className="inline-flex h-11 items-center text-[15px] font-medium text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground"
                  >
                    {m.label}
                  </a>
                ))}
                <a
                  href={VIEW_PRICING_CTA_HREF}
                  data-hub-event="pricing_click"
                  data-hub-label={`industry_${item.slug}`}
                  className="inline-flex h-11 items-center text-[15px] font-medium text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground"
                >
                  Pricing
                </a>
                <a
                  href={HUB_LINKS.demo}
                  data-hub-event="demo_booking_click"
                  data-hub-label={`industry_${item.slug}`}
                  className="inline-flex h-11 items-center text-[15px] font-medium text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground"
                >
                  Book a demo
                </a>
              </div>
            </div>
          </details>
        );
      })}
    </div>
  );
}

function Modules() {
  return (
    <ul className="grid grid-cols-2 gap-x-6 sm:grid-cols-3">
      {HUB_MODULES.map((m) => {
        const Icon = MODULE_ICONS[m.icon];
        return (
          <li key={m.label} className="border-t border-border">
            <a
              href={m.href}
              data-hub-event="product_explore"
              data-hub-label={m.href}
              className="group flex min-h-[56px] items-center gap-3 text-[15px] font-medium leading-tight text-foreground transition-colors duration-150 hover:text-blue"
            >
              <Icon size={19} strokeWidth={1.6} className="shrink-0 text-muted transition-colors duration-150 group-hover:text-blue" aria-hidden />
              {m.label}
            </a>
          </li>
        );
      })}
    </ul>
  );
}

function Zovi() {
  return (
    <section id="zovi" aria-labelledby="zovi-title" className="-mx-5 scroll-mt-4 bg-foreground px-5 py-12 text-white lg:mx-0 lg:rounded-2xl lg:p-10">
      <div className="grid gap-8 md:grid-cols-2 md:items-center">
        <div>
          <h2 id="zovi-title" className="text-balance text-[26px] font-semibold leading-tight tracking-[-0.025em] text-white lg:text-[30px]">
            {HUB_ZOVI.headline}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-white/75">{HUB_ZOVI.text}</p>
          <a
            href={HUB_ZOVI.href}
            data-hub-event="product_explore"
            data-hub-label="zovi"
            className="mt-5 inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-white px-5 text-[15px] font-semibold text-foreground transition-colors duration-150 hover:bg-surface-hover focus-visible:outline-white"
          >
            {HUB_ZOVI.cta} <ArrowRight size={16} aria-hidden />
          </a>
        </div>
        <figure>
          <ol className="flex flex-col gap-2" aria-label={HUB_ZOVI.caption}>
            {HUB_ZOVI.chat.map((m, i) => (
              <li
                key={i}
                className={cn(
                  "max-w-[86%] rounded-xl px-3.5 py-2.5 text-[15px] leading-snug text-[#111b21]",
                  m.from === "owner" ? "self-end rounded-br-[4px] bg-[#d9fdd3]" : "self-start rounded-bl-[4px] bg-white",
                )}
              >
                <span className="sr-only">{m.from === "owner" ? "Owner: " : "Zovi: "}</span>
                <span className={m.list ? "font-semibold" : undefined}>{m.text}</span>
                {m.list ? (
                  <ol className="mt-1.5 list-decimal space-y-1 pl-5">
                    {m.list.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ol>
                ) : null}
              </li>
            ))}
          </ol>
          <figcaption className="mt-3 text-sm text-white/70">{HUB_ZOVI.caption}</figcaption>
        </figure>
      </div>
    </section>
  );
}

function Resources() {
  return (
    <div className="grid gap-x-10 gap-y-7 sm:grid-cols-2 sm:gap-y-9">
      <div>
        <h3 className="text-base font-semibold text-foreground">Watch</h3>
        <ul className="mt-1">
          {HUB_VIDEOS.map((v) => (
            <li key={v.id} className="border-b border-border last:border-b-0">
              <a href={v.src} data-hub-video={v.id} className="group flex items-center gap-3.5 py-3">
                <span className="relative block h-[50px] w-20 shrink-0 overflow-hidden rounded-md border border-border bg-surface">
                  <Image src={v.poster} alt="" fill sizes="80px" className="object-cover object-top" />
                </span>
                <span>
                  <span className="block text-[15px] font-medium text-foreground group-hover:text-blue">{v.title}</span>
                  <span className="block text-sm leading-snug text-muted">
                    {v.text} {v.size}
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      {HUB_RESOURCES.map((group) => (
        <div key={group.title}>
          <h3 className="text-base font-semibold text-foreground">{group.title}</h3>
          <ul className="mt-1">
            {group.items.map((item) => (
              <li key={item.href} className="flex items-center border-b border-border last:border-b-0">
                <a
                  href={item.href}
                  {...(item.file ? ext : {})}
                  data-hub-event={item.href === VIEW_PRICING_CTA_HREF ? "pricing_click" : "resource_open"}
                  data-hub-label={item.href}
                  className="group flex min-h-[48px] min-w-0 flex-1 flex-col justify-center sm:py-3"
                >
                  <span className="block text-[15px] font-medium text-foreground group-hover:text-blue">
                    {item.label}
                    {item.file ? <span className="font-normal text-muted">, {item.file.type} {item.file.size}</span> : null}
                  </span>
                  <span className="hidden text-sm leading-snug text-muted sm:block">{item.text}</span>
                </a>
                {item.file ? (
                  <a
                    href={item.href}
                    download
                    aria-label={`Download ${item.label}, ${item.file.type}, ${item.file.size}`}
                    data-hub-event="brochure_download"
                    data-hub-label={item.href}
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-muted transition-colors duration-150 hover:bg-surface hover:text-foreground"
                  >
                    <Download size={18} aria-hidden />
                  </a>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function ContactCard() {
  const row = "flex min-h-[56px] items-center gap-3.5 border-b border-border py-2.5";
  const icon = "shrink-0 text-muted";
  return (
    <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
      <div>
        <p className="text-[17px] font-semibold text-foreground">Zoveto Technologies LLP</p>
        <ul className="mt-2 text-[15px]">
          <li>
            <a href={HUB_LINKS.phone} data-hub-event="phone_click" data-hub-label="contact" className={cn(row, "font-medium text-foreground hover:text-blue")}>
              <Phone size={18} className={icon} aria-hidden /> {HUB_CONTACT.phoneDisplay}
            </a>
          </li>
          <li>
            <a href={HUB_LINKS.whatsappPlain} {...ext} data-hub-whatsapp data-hub-event="whatsapp_click" data-hub-label="contact" className={cn(row, "font-medium text-foreground hover:text-blue")}>
              <WhatsAppIcon className="h-[18px] w-[18px] shrink-0 text-[#25D366]" /> WhatsApp, same number
            </a>
          </li>
          <li>
            <a href={HUB_LINKS.email} data-hub-event="email_click" data-hub-label="contact" className={cn(row, "font-medium text-foreground hover:text-blue")}>
              <Mail size={18} className={icon} aria-hidden /> {HUB_CONTACT.email}
            </a>
          </li>
          <li>
            <a href="/" data-hub-event="website_click" data-hub-label="contact" className={cn(row, "font-medium text-foreground hover:text-blue")}>
              <Globe size={18} className={icon} aria-hidden /> zoveto.com
            </a>
          </li>
          <li className={cn(row, "text-foreground")}>
            <Clock size={18} className={icon} aria-hidden /> {COMPANY_FACTS.businessHours}
          </li>
          <li className={cn(row, "text-foreground")}>
            <MapPin size={18} className={icon} aria-hidden />
            <span>
              {HUB_CONTACT.address}{" "}
              <a href={HUB_LINKS.directions} {...ext} data-hub-event="directions_click" className="whitespace-nowrap font-semibold text-blue">
                Directions
              </a>
            </span>
          </li>
        </ul>
        <a
          href={HUB_LINKS.vcard}
          data-hub-event="vcard_download"
          data-hub-label="contact"
          className="mt-5 inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl border border-foreground px-5 text-[15px] font-semibold text-foreground transition-colors duration-150 hover:bg-foreground hover:text-white sm:w-auto"
        >
          <UserPlus size={18} aria-hidden /> Save contact
        </a>
      </div>

      {HUB_SECTIONS.founders ? (
        <div>
          <p className="text-[17px] font-semibold text-foreground">Founders</p>
          <ul className="mt-2">
            {[...TEAM_MEMBERS].reverse().map((m) => (
              <li key={m.id} className="flex items-center gap-4 border-b border-border py-4 last:border-b-0">
                <span className="relative block h-[72px] w-[60px] shrink-0 overflow-hidden rounded-lg bg-surface">
                  <Image src={m.image} alt={`Portrait of ${m.name}`} fill sizes="60px" className={cn("object-cover", m.imageObjectClass)} />
                </span>
                <span className="min-w-0">
                  <span className="block text-base font-semibold text-foreground">{m.name}</span>
                  <span className="block text-sm text-muted">{m.role}</span>
                  {m.linkedinUrl ? (
                    <a
                      href={teamLinkedInSmartPath(m.id)}
                      {...ext}
                      data-hub-event="social_click"
                      data-hub-label={`linkedin_${m.id}`}
                      aria-label={`${m.name} on LinkedIn`}
                      className="inline-flex min-h-[32px] items-center gap-1 text-sm font-semibold text-blue"
                    >
                      LinkedIn <ArrowUpRight size={14} aria-hidden />
                    </a>
                  ) : null}
                </span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}

function HubFooter() {
  return (
    <footer className="border-t border-border pb-[calc(5.5rem+env(safe-area-inset-bottom,0px))] pt-8 lg:pb-12">
      {HUB_SECTIONS.social ? (
        <ul className="flex gap-1" aria-label="Zoveto on social media">
          {HUB_SOCIAL.map((s) => {
            const Icon = SOCIAL_ICONS[s.id];
            return (
              <li key={s.id} className="first:-ml-3">
                <a
                  href={s.href}
                  {...ext}
                  aria-label={`Zoveto on ${s.label}`}
                  data-hub-event="social_click"
                  data-hub-label={s.id}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-foreground transition-colors duration-150 hover:bg-surface"
                >
                  <Icon className="h-5 w-5" />
                </a>
              </li>
            );
          })}
        </ul>
      ) : null}
      <ul className="mt-3 flex flex-wrap items-center gap-x-5 text-sm text-muted">
        {HUB_LEGAL.map((l) => (
          <li key={l.href}>
            <a href={l.href} className="inline-flex h-11 items-center hover:text-foreground">
              {l.label}
            </a>
          </li>
        ))}
        <li>
          <HubCookieButton />
        </li>
      </ul>
      <p className="mt-2 text-sm text-muted">{LEGAL_ENTITY_NAME}</p>
    </footer>
  );
}

export function HubPage() {
  const url = canonicalUrl(HUB_PATH);
  return (
    <div id="hub" className="relative bg-background">
      <div className="mx-auto max-w-[1160px] lg:grid lg:grid-cols-[348px_minmax(0,1fr)] lg:gap-[72px] lg:px-8">
        {/* Who we are and what to do next. On a desktop it stays put while the rest scrolls. */}
        <div className="lg:sticky lg:top-0 lg:max-h-screen lg:self-start lg:overflow-y-auto lg:pb-8 lg:pt-6 lg:[scrollbar-width:none]">
          <header className="flex h-[60px] items-center justify-between border-b border-border pl-5 pr-2 pt-[env(safe-area-inset-top,0px)] lg:border-0 lg:px-0">
            <a href="/" aria-label="Zoveto home" className="inline-flex h-11 items-center gap-2" data-hub-event="website_click" data-hub-label="logo">
              <BrandIcon className="h-7 w-7 shrink-0 rounded-md" priority />
              <BrandDotWordmark />
            </a>
            <HubShareButton url={url} />
          </header>
          <Identity />
        </div>

        <div className="mt-10 min-w-0 px-5 lg:mt-0 lg:px-0 lg:pt-8">
          {HUB_SECTIONS.film ? (
            <section id="product" aria-labelledby="product-title" className="scroll-mt-4 border-t border-border pt-10 lg:border-0 lg:pt-4">
              <div className="grid gap-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] sm:items-center sm:gap-10">
                <div>
                  <h2 id="product-title" className="text-balance text-[26px] font-semibold leading-tight tracking-[-0.025em] text-foreground lg:text-[30px]">
                    {HUB_FILM.title}
                  </h2>
                  <p className="mt-2 text-base text-muted">{HUB_FILM.text}</p>
                </div>
                <HubFilm />
              </div>
            </section>
          ) : null}

          {HUB_SECTIONS.screens ? (
            <Section id="screens" title="Look inside Zoveto" text="Real screens with demonstration data." className="mt-8 lg:mt-12">
              <HubScreens />
            </Section>
          ) : null}

          {HUB_SECTIONS.industries ? (
            <Section id="industries" title="Solutions for your business">
              <Industries />
            </Section>
          ) : null}

          {HUB_SECTIONS.modules ? (
            <Section id="modules" title="Everything it covers" text="Start with one module or run the whole company on it.">
              <Modules />
            </Section>
          ) : null}

          {HUB_SECTIONS.zovi ? <Zovi /> : null}

          {HUB_SECTIONS.resources ? (
            <Section id="resources" title="Resources" className="border-t-0">
              <Resources />
            </Section>
          ) : null}

          {HUB_SECTIONS.contact ? (
            <Section id="contact" title="Contact">
              <ContactCard />
            </Section>
          ) : null}

          {HUB_SECTIONS.enquiry ? (
            <Section id="enquiry" title="Send an enquiry" text="For sales, partnerships, resellers, investors and existing customers. The team replies by email in business hours.">
              <HubEnquiryForm phoneDisplay={HUB_CONTACT.phoneDisplay} phoneHref={HUB_LINKS.phone} />
            </Section>
          ) : null}

          <HubFooter />
        </div>
      </div>

      <div
        id="hub-bar"
        data-show="false"
        className="fixed inset-x-0 bottom-0 z-[90] flex gap-2.5 border-t border-border bg-card px-4 pb-[calc(0.625rem+env(safe-area-inset-bottom,0px))] pt-2.5 lg:hidden"
      >
        <a
          href={HUB_LINKS.demo}
          data-hub-event="demo_booking_click"
          data-hub-label="bar"
          className="flex min-h-[48px] flex-1 items-center justify-center rounded-xl bg-blue px-4 text-base font-semibold text-white"
        >
          Book a demo
        </a>
        <a
          href={HUB_LINKS.whatsappPlain}
          {...ext}
          data-hub-whatsapp
          data-hub-event="whatsapp_click"
          data-hub-label="bar"
          aria-label="Chat with sales on WhatsApp"
          className="flex min-h-[48px] w-14 items-center justify-center rounded-xl border border-border bg-card"
        >
          <WhatsAppIcon className="h-6 w-6 text-[#25D366]" />
        </a>
      </div>

      <HubVideoHost />
      <HubRuntime />
    </div>
  );
}

