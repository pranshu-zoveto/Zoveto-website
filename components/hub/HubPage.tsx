import type { ReactNode } from "react";
import Image from "next/image";
import { ArrowRight, Mail, MapPin, Phone, Play, Plus, UserPlus, type LucideIcon } from "lucide-react";
import { BrandDotWordmark } from "@/components/brand/BrandDotWordmark";
import { BrandIcon } from "@/components/brand/BrandLogos";
import { HubCookieButton } from "@/components/hub/HubCookieButton";
import { HubEnquiryForm } from "@/components/hub/HubEnquiryForm";
import { HubFilm } from "@/components/hub/HubFilm";
import { SOCIAL_ICONS, WhatsAppIcon } from "@/components/hub/HubIcons";
import { HubRuntime } from "@/components/hub/HubRuntime";
import { HubShareButton } from "@/components/hub/HubShareButton";
import { HubVideoHost } from "@/components/hub/HubVideoHost";
import { HUB_PATH } from "@/lib/hub/campaigns";
import {
  HUB_CONTACT, HUB_IDENTITY, HUB_INDUSTRIES, HUB_LEGAL, HUB_LINKS, HUB_MORE, HUB_OFFER, HUB_SOCIAL, HUB_VIDEOS,
} from "@/lib/hub/content";
import { HUB_PRICE } from "@/lib/hub/price";
import { LEGAL_ENTITY_NAME } from "@/lib/legal-entity";
import { VIEW_PRICING_CTA_HREF } from "@/lib/marketing-cta";
import { canonicalUrl } from "@/lib/site";
import { TEAM_MEMBERS, teamLinkedInSmartPath } from "@/lib/team";
import { cn } from "@/lib/utils";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
const wrap = "mx-auto max-w-[1120px] px-5 lg:px-8";
const h2 = "text-balance text-[32px] font-medium leading-[1.05] tracking-[-0.04em] text-foreground lg:text-[44px]";

function Hero() {
  const second =
    "flex min-h-[52px] items-center justify-center gap-2 whitespace-nowrap rounded-[14px] bg-surface text-base font-medium text-foreground transition-colors duration-150 hover:bg-surface-hover";
  return (
    <div className="hub-light pb-20 lg:pb-32 lg:pt-10">
      <div className="lg:mx-auto lg:grid lg:max-w-[1120px] lg:grid-cols-[minmax(0,1fr)_minmax(0,580px)] lg:items-center lg:gap-14 lg:px-8">
      <div className="px-5 pb-9 pt-6 lg:p-0">
        <h1 className="text-balance text-[clamp(38px,11.8vw,50px)] font-medium leading-[0.98] tracking-[-0.052em] text-foreground lg:text-[62px]">
          {HUB_IDENTITY.headline}
        </h1>
        <p className="mt-4 max-w-[40ch] text-[17px] leading-[1.42] text-muted lg:mt-6 lg:text-xl">{HUB_IDENTITY.description}</p>
        <div id="hub-actions" className="mt-6 max-w-[440px] lg:mt-9">
          <a
            href={HUB_LINKS.demo}
            data-hub-event="demo_booking_click"
            data-hub-label="top"
            className="flex min-h-[56px] items-center justify-center rounded-[14px] bg-[var(--hub-jade)] px-5 text-[17px] font-medium text-[var(--hub-on-jade)] transition-colors duration-150 hover:bg-blue-hover"
          >
            Book a demo
          </a>
          <div className="mt-2 grid grid-cols-2 gap-2">
            <a href={HUB_LINKS.whatsappPlain} {...ext} data-hub-whatsapp data-hub-event="whatsapp_click" data-hub-label="top" className={second}>
              <WhatsAppIcon className="h-[18px] w-[18px]" /> WhatsApp
            </a>
            <a href={HUB_LINKS.vcard} data-hub-event="vcard_download" data-hub-label="top" className={second}>
              <UserPlus size={18} strokeWidth={1.9} aria-hidden /> Save contact
            </a>
          </div>
        </div>
      </div>
      <HubFilm />
      </div>
    </div>
  );
}

function Offer() {
  const video = HUB_VIDEOS[0]!;
  return (
    <section id="offer" aria-labelledby="offer-title" className={cn(wrap, "pb-14 pt-10 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-16 lg:py-24")}>
      <div>
        <h2 id="offer-title" className={h2}>
          What you get
        </h2>
        <a
          href={video.src}
          data-hub-video={video.id}
          className="mt-3 inline-flex min-h-[44px] items-center gap-2 text-[17px] font-medium text-blue hover:text-foreground"
        >
          <Play size={15} fill="currentColor" aria-hidden /> See the whole screen
        </a>
      </div>
      <ul className="mt-5 lg:mt-0">
        {HUB_OFFER.map((o) => (
          <li key={o.label} className="border-t border-border last:border-b">
            <a
              href={o.href}
              data-hub-event="product_explore"
              data-hub-label={o.href}
              className="group flex items-center justify-between gap-5 py-3.5 lg:py-5"
            >
              <span className="lg:grid lg:flex-1 lg:grid-cols-[232px_minmax(0,1fr)] lg:items-baseline">
                <span className="block text-[22px] font-medium leading-tight tracking-[-0.025em] text-foreground lg:text-2xl">{o.label}</span>
                <span className="mt-0.5 block text-[15px] leading-snug text-muted lg:mt-0 lg:text-base">{o.text}</span>
              </span>
              <ArrowRight size={18} strokeWidth={1.75} className="shrink-0 text-muted transition-transform duration-150 motion-safe:group-hover:translate-x-1" aria-hidden />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Price() {
  return (
    <section id="price" aria-labelledby="price-title" className="hub-light hub-light-low border-t border-border pb-20 pt-12 text-white lg:pb-28 lg:pt-20">
      <div className={cn(wrap, "lg:grid lg:grid-cols-2 lg:items-end lg:gap-16")}>
        <div>
          <h2 id="price-title" className="text-[17px] font-medium text-muted">
            The whole system
          </h2>
          <p className="mt-2 text-[clamp(56px,18.5vw,76px)] font-medium leading-none tracking-[-0.06em] text-white lg:text-[120px]">{HUB_PRICE.amount}</p>
          <p className="mt-2 text-balance text-[22px] font-medium leading-tight tracking-[-0.025em] text-white lg:text-[28px]">a month. {HUB_PRICE.includes}</p>
        </div>
        <div className="mt-6 lg:mt-0">
          <p className="text-[15px] leading-relaxed text-muted lg:text-[17px]">
            {HUB_PRICE.trial} {HUB_PRICE.note}
          </p>
          <div className="mt-5 grid grid-cols-2 gap-2 lg:max-w-[440px]">
            <a
              href="/signup"
              data-hub-event="trial_click"
              className="flex min-h-[52px] items-center justify-center rounded-[14px] bg-white px-3 text-base font-medium text-[var(--hub-on-jade)] transition-colors duration-150 hover:bg-blue-hover focus-visible:outline-white"
            >
              Start free trial
            </a>
            <a
              href={VIEW_PRICING_CTA_HREF}
              data-hub-event="pricing_click"
              data-hub-label="price"
              className="flex min-h-[52px] items-center justify-center rounded-[14px] bg-surface px-3 text-base font-medium text-white transition-colors duration-150 hover:bg-surface-hover focus-visible:outline-white"
            >
              All prices
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Trades() {
  return (
    <section id="industries" aria-labelledby="industries-title" className={cn(wrap, "py-12 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-16 lg:py-24")}>
      <h2 id="industries-title" className={h2}>
        Made for your trade
      </h2>
      <ul className="mt-5 grid grid-cols-2 gap-2 lg:mt-0 lg:grid-cols-3">
        {HUB_INDUSTRIES.map((i) => (
          <li key={i.slug}>
            <a
              href={`/industries/${i.slug}`}
              data-industry={i.slug}
              data-hub-event="industry_selected"
              data-hub-label={i.slug}
              className="flex h-full min-h-[72px] items-end rounded-[14px] bg-surface px-3.5 py-3 text-base font-medium leading-tight tracking-[-0.01em] text-foreground transition-colors duration-150 hover:bg-surface-hover data-[yours]:bg-[var(--hub-jade)] data-[yours]:text-[var(--hub-on-jade)] lg:min-h-[112px] lg:text-lg"
            >
              {i.label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Reach({ href, icon, label, value, event, external }: { href: string; icon: ReactNode; label: string; value: string; event: string; external?: boolean }) {
  return (
    <li className="border-t border-border">
      <a
        href={href}
        {...(external ? ext : {})}
        data-hub-event={event}
        data-hub-label="contact"
        {...(event === "whatsapp_click" ? { "data-hub-whatsapp": "" } : {})}
        className="flex min-h-[60px] items-center gap-4 py-2.5 text-foreground hover:text-blue"
      >
        {icon}
        <span className="min-w-0">
          <span className="block text-[17px] font-medium leading-snug">{label}</span>
          <span className="block text-[15px] leading-snug text-muted">{value}</span>
        </span>
      </a>
    </li>
  );
}
const glyph = (Icon: LucideIcon) => <Icon size={20} strokeWidth={1.75} className="shrink-0" aria-hidden />;

function Contact() {
  const LinkedIn = SOCIAL_ICONS.linkedin;
  return (
    <section id="contact" aria-labelledby="contact-title" className={cn(wrap, "pb-12 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-16 lg:pb-24")}>
      <div>
        <h2 id="contact-title" className={h2}>
          Talk to us
        </h2>
        <ul className="mt-5 grid grid-cols-2 gap-2">
          {[...TEAM_MEMBERS].reverse().map((m) => (
            <li key={m.id}>
              <span className="relative block aspect-[4/5] overflow-hidden rounded-[14px] bg-surface">
                <Image src={m.image} alt={`Portrait of ${m.name}`} fill sizes="(min-width: 1024px) 210px, 50vw" className={cn("object-cover grayscale", m.imageObjectClass)} />
              </span>
              <span className="mt-2.5 flex items-start justify-between gap-1">
                <span className="min-w-0">
                  <span className="block text-base font-medium leading-tight tracking-[-0.01em] text-foreground">{m.name}</span>
                  <span className="mt-0.5 block text-[15px] text-muted">{m.role.replace(/, Zoveto$/, "")}</span>
                </span>
                {m.linkedinUrl ? (
                  <a
                    href={teamLinkedInSmartPath(m.id)}
                    {...ext}
                    data-hub-event="social_click"
                    data-hub-label={`linkedin_${m.id}`}
                    aria-label={`${m.name} on LinkedIn`}
                    className="-mr-2 -mt-2.5 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-foreground hover:bg-surface"
                  >
                    <LinkedIn className="h-[18px] w-[18px]" />
                  </a>
                ) : null}
              </span>
            </li>
          ))}
        </ul>
      </div>
      <ul className="mt-7 border-b border-border lg:mt-0 lg:self-start">
        <Reach href={HUB_LINKS.phone} icon={glyph(Phone)} label="Call" value={HUB_CONTACT.phoneDisplay} event="phone_click" />
        <Reach href={HUB_LINKS.whatsappPlain} icon={<WhatsAppIcon className="h-5 w-5 shrink-0" />} label="WhatsApp" value="Same number" event="whatsapp_click" external />
        <Reach href={HUB_LINKS.email} icon={glyph(Mail)} label="Email" value={HUB_CONTACT.email} event="email_click" />
        <Reach href={HUB_LINKS.directions} icon={glyph(MapPin)} label="Visit" value={HUB_CONTACT.address} event="directions_click" external />
        <li className="border-t border-border">
          <details id="enquiry" className="group">
            <summary className="flex min-h-[60px] cursor-pointer items-center gap-4 py-2.5 text-foreground hover:text-blue">
              <Plus size={20} strokeWidth={1.75} className="shrink-0 transition-transform duration-150 group-open:rotate-45" aria-hidden />
              <span>
                <span className="block text-[17px] font-medium leading-snug">Write to us</span>
                <span className="block text-[15px] leading-snug text-muted">Sales, partnership, support or investment</span>
              </span>
            </summary>
            <div className="pb-6 pt-3">
              <HubEnquiryForm phoneDisplay={HUB_CONTACT.phoneDisplay} phoneHref={HUB_LINKS.phone} />
            </div>
          </details>
        </li>
      </ul>
    </section>
  );
}

function Foot() {
  return (
    <footer className="bg-surface pb-[calc(1.75rem+env(safe-area-inset-bottom,0px))] pt-8">
      <div className={wrap}>
        <ul className="grid grid-cols-2 text-[15px] font-medium text-foreground lg:flex lg:flex-wrap lg:gap-x-8">
          {HUB_MORE.map((l) => (
            <li key={l.href}>
              <a href={l.href} data-hub-event={l.href === "/" ? "website_click" : "resource_open"} data-hub-label={l.href} className="inline-flex min-h-[44px] items-center hover:text-blue">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex items-center justify-between gap-4 border-t border-border pt-4">
          <p className="whitespace-nowrap text-sm font-medium text-foreground">{HUB_IDENTITY.tagline}</p>
          <ul className="-mr-3 flex" aria-label="Zoveto on social media">
            {HUB_SOCIAL.map((s) => {
              const Icon = SOCIAL_ICONS[s.id];
              return (
                <li key={s.id}>
                  <a href={s.href} {...ext} aria-label={`Zoveto on ${s.label}`} data-hub-event="social_click" data-hub-label={s.id} className="inline-flex h-11 w-9 items-center justify-center rounded-full text-foreground hover:text-blue">
                    <Icon className="h-[18px] w-[18px]" />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
        <ul className="flex flex-wrap gap-x-5 text-sm text-muted">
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
        <p className="text-sm text-muted">{LEGAL_ENTITY_NAME}</p>
      </div>
    </footer>
  );
}

/** What Zoveto is, what you get, what it costs, who it's for and how to reach us. Nothing else. */
export function HubPage() {
  return (
    <div id="hub" className="bg-background">
      <header className="hub-brand mx-auto flex max-w-[1120px] items-center justify-between pb-1 pl-5 pr-2 pt-[calc(0.5rem+env(safe-area-inset-top,0px))] lg:px-8 lg:py-5">
        <a href="/" aria-label="Zoveto home" className="inline-flex h-11 items-center gap-2" data-hub-event="website_click" data-hub-label="logo">
          <BrandIcon className="h-7 w-7 shrink-0 rounded-md" priority />
          <BrandDotWordmark className="text-white" />
        </a>
        <HubShareButton url={canonicalUrl(HUB_PATH)} />
      </header>
      <Hero />
      <Offer />
      <Price />
      <Trades />
      <Contact />
      <Foot />

      <div id="hub-bar" data-show="false" className="fixed inset-x-0 bottom-0 z-[90] flex gap-2 border-t border-border bg-background px-4 pb-[calc(0.625rem+env(safe-area-inset-bottom,0px))] pt-2.5 lg:hidden">
        <a href={HUB_LINKS.demo} data-hub-event="demo_booking_click" data-hub-label="bar" className="flex min-h-[52px] flex-1 items-center justify-center rounded-[14px] bg-[var(--hub-jade)] px-4 text-[17px] font-medium text-[var(--hub-on-jade)]">
          Book a demo
        </a>
        <a
          href={HUB_LINKS.whatsappPlain}
          {...ext}
          data-hub-whatsapp
          data-hub-event="whatsapp_click"
          data-hub-label="bar"
          aria-label="Chat on WhatsApp"
          className="flex min-h-[52px] w-[60px] items-center justify-center rounded-[14px] bg-surface text-foreground"
        >
          <WhatsAppIcon className="h-6 w-6" />
        </a>
      </div>

      <HubVideoHost />
      <HubRuntime />
    </div>
  );
}
