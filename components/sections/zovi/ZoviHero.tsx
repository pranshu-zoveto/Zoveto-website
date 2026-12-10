import Link from "next/link";
import { Check } from "lucide-react";
import { DirectAnswerLead } from "@/components/aeo/DirectAnswerLead";
import { Text } from "@/components/ui/Text";
import { ZOVI_PLAN_SCENARIO, ZOVI_TASK_SCENARIO, ZoviPhoneDemo } from "@/components/sections/home/ZoviPhoneDemo";
import { EARLY_ACCESS_CTA_HREF, EARLY_ACCESS_CTA_LABEL } from "@/lib/marketing-cta";
import type { SeoLanding } from "@/lib/seo-landings";

const QUICK_POINTS = [
  "Ask about cash, stock, orders and dues in plain words",
  "Assign tasks to your team from the chat",
  "Daily Hustle List every morning, ranked by impact",
  "Nothing is sent or changed until you reply YES",
] as const;

/** /whatsapp hero: H1 + direct answer on the left, animated Zovi phone (morning plan, task assignment) on the right. */
export function ZoviHero({ landing }: { landing: SeoLanding }) {
  return (
    <header className="mx-auto mb-14 grid max-w-6xl items-center gap-10 lg:mb-20 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-16">
      <div className="min-w-0">
        <Text variant="label-uppercase" className="mb-4 text-blue">
          {landing.eyebrow ?? landing.breadcrumbName}
        </Text>
        <Text variant="display-2" as="h1" className="mb-6 text-balance text-foreground">
          {landing.h1}
        </Text>
        <DirectAnswerLead text={landing.directAnswer} />
        <ul className="mb-8 grid gap-2.5 sm:grid-cols-2">
          {QUICK_POINTS.map((p) => (
            <li key={p} className="flex items-start gap-2 text-[15px] leading-snug text-foreground">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue" strokeWidth={2.5} aria-hidden />
              <span>{p}</span>
            </li>
          ))}
        </ul>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <Link
            href={EARLY_ACCESS_CTA_HREF}
            className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-blue px-6 text-[15px] font-semibold text-white transition hover:bg-blue/90"
          >
            {EARLY_ACCESS_CTA_LABEL}
          </Link>
          <Link
            href="/contact?intent=demo&slug=zovi#demo"
            className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-border bg-white px-6 text-[15px] font-semibold text-foreground transition hover:bg-surface"
          >
            See Zovi on a demo
          </Link>
        </div>
      </div>
      <ZoviPhoneDemo scenarios={[ZOVI_PLAN_SCENARIO, ZOVI_TASK_SCENARIO]} />
    </header>
  );
}
