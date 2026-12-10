import Link from "next/link";
import type { ReactNode } from "react";
import { DirectAnswerLead } from "@/components/aeo/DirectAnswerLead";
import { BreadcrumbSchema } from "@/components/seo/BreadcrumbSchema";
import { FAQPageSchema } from "@/components/seo/FAQPageSchema";
import { Button } from "@/components/ui/Button";
import { EARLY_ACCESS_CTA_HREF, EARLY_ACCESS_CTA_LABEL } from "@/lib/marketing-cta";
import { Text } from "@/components/ui/Text";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import type { SeoLanding } from "@/lib/seo-landings";
import { canonicalUrl } from "@/lib/site";

type Props = {
  landing: SeoLanding;
  /** Optional custom hero (must render the page's single H1). Replaces the default eyebrow/H1/answer block. */
  hero?: ReactNode;
};

export function SeoLandingLayout({ landing, hero }: Props) {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: landing.breadcrumbName, path: landing.path },
  ];

  return (
    <main className="relative overflow-hidden bg-background pb-16 pt-24 md:pb-24 md:pt-44">
      <BreadcrumbSchema items={crumbs} />
      <FAQPageSchema faqs={landing.faqs} url={canonicalUrl(landing.path)} />
      <div className="container relative z-10 mx-auto max-w-content px-5 sm:px-6">
        {hero}
        <article className="mx-auto max-w-3xl">
          {hero ? null : (
            <>
              <Text variant="label-uppercase" className="mb-4 text-muted-2">
                {landing.eyebrow ?? landing.breadcrumbName}
              </Text>
              <Text variant="display-2" as="h1" className="mb-6 text-balance text-foreground">
                {landing.h1}
              </Text>
              <DirectAnswerLead text={landing.directAnswer} />
            </>
          )}
          <Text variant="body-lg" as="p" className="prose-justify mb-12 text-pretty text-muted">
            {landing.intro}
          </Text>

          {landing.sections.map((s) => (
            <section key={s.h2} className="mb-10">
              <Text variant="heading-1" as="h2" className="mb-4 text-xl text-foreground md:text-2xl">
                {s.h2}
              </Text>
              {s.paragraphs.map((para, i) => (
                <Text key={`${s.h2}-${i}`} variant="body-base" as="p" className="prose-justify mb-4 text-muted leading-relaxed">
                  {para}
                </Text>
              ))}
              {s.bullets && s.bullets.length > 0 ? (
                <ul className="mt-4 list-disc space-y-2 pl-5 text-muted leading-relaxed">
                  {s.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}

          <div className="mb-12 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Link href={EARLY_ACCESS_CTA_HREF}>
              <Button variant="primary" size="lg" className="w-full sm:w-auto">
                {EARLY_ACCESS_CTA_LABEL}
              </Button>
            </Link>
            <Link href="/pricing">
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                View pricing
              </Button>
            </Link>
            <Link href="/implementation">
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                See setup path
              </Button>
            </Link>
            <Link href={landing.deepLink.href} className="text-sm font-medium text-blue underline-offset-2 hover:underline">
              {landing.deepLink.label}
            </Link>
          </div>

          {landing.related && landing.related.length > 0 ? (
            <nav aria-labelledby="related-heading" className="mb-12 rounded-2xl border border-border bg-card p-5 sm:p-6">
              <Text variant="heading-1" as="h2" id="related-heading" className="mb-4 text-lg text-foreground">
                Related pages
              </Text>
              <ul className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
                {landing.related.map((r) => (
                  <li key={r.href}>
                    <Link href={r.href} className="text-[15px] font-medium text-blue underline-offset-4 hover:underline">
                      {r.label} →
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ) : null}

          <section className="space-y-6" aria-labelledby="faq-heading">
            <Text variant="heading-1" as="h2" id="faq-heading" className="text-xl text-foreground">
              Frequently asked questions
            </Text>
            <FaqAccordion
              items={landing.faqs}
              idPrefix={`seo-${landing.path.replace(/^\//, "").replace(/\//g, "-")}`}
            />
          </section>
        </article>
      </div>
    </main>
  );
}
