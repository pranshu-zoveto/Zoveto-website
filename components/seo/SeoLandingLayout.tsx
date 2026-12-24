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

const LINK_RE = /\[([^\]]+)\]\((\/[^)]*|https:\/\/[^)]+)\)/g;

function LinkedCopy({ text }: { text: string }) {
  const nodes: ReactNode[] = [];
  let last = 0;
  let match: RegExpExecArray | null;
  const re = new RegExp(LINK_RE);
  while ((match = re.exec(text)) !== null) {
    if (match.index > last) nodes.push(text.slice(last, match.index));
    nodes.push(
      <Link
        key={`${match[2]}-${match.index}`}
        href={match[2]}
        className="font-medium text-blue underline-offset-2 hover:underline"
      >
        {match[1]}
      </Link>,
    );
    last = match.index + match[0].length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return <>{nodes}</>;
}

export function SeoLandingLayout({ landing, hero }: Props) {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: landing.breadcrumbName, path: landing.path },
  ];
  const primaryCta = landing.ctas?.primary ?? { href: EARLY_ACCESS_CTA_HREF, label: EARLY_ACCESS_CTA_LABEL };
  const secondaryCta = landing.ctas?.secondary ?? { href: "/pricing", label: "View pricing" };

  return (
    <main className="relative overflow-hidden bg-background pb-16 pt-24 md:pb-24 md:pt-44">
      <BreadcrumbSchema items={crumbs} />
      <FAQPageSchema faqs={landing.faqs} url={canonicalUrl(landing.path)} />
      {landing.extraJsonLd && landing.extraJsonLd.length > 0 ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": landing.extraJsonLd,
            }),
          }}
        />
      ) : null}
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
            <LinkedCopy text={landing.intro} />
          </Text>

          {landing.sections.map((s) => (
            <section key={s.h2} className="mb-10">
              <Text variant="heading-1" as="h2" className="mb-4 text-xl text-foreground md:text-2xl">
                {s.h2}
              </Text>
              {s.paragraphs.map((para, i) => (
                <Text key={`${s.h2}-${i}`} variant="body-base" as="p" className="prose-justify mb-4 text-muted leading-relaxed">
                  <LinkedCopy text={para} />
                </Text>
              ))}
              {s.bullets && s.bullets.length > 0 ? (
                s.ordered ? (
                  <ol className="mt-4 list-decimal space-y-2 pl-5 text-muted leading-relaxed">
                    {s.bullets.map((b) => (
                      <li key={b}>
                        <LinkedCopy text={b} />
                      </li>
                    ))}
                  </ol>
                ) : (
                  <ul className="mt-4 list-disc space-y-2 pl-5 text-muted leading-relaxed">
                    {s.bullets.map((b) => (
                      <li key={b}>
                        <LinkedCopy text={b} />
                      </li>
                    ))}
                  </ul>
                )
              ) : null}
              {s.table ? (
                <div className="mt-4 overflow-x-auto rounded-2xl border border-border">
                  <table className="min-w-full border-collapse text-left text-sm">
                    <thead className="bg-card">
                      <tr>
                        {s.table.headers.map((h) => (
                          <th key={h} className="border-b border-border px-4 py-3 font-semibold text-foreground">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {s.table.rows.map((row) => (
                        <tr key={row[0]} className="align-top">
                          {row.map((cell, i) => (
                            <td key={`${row[0]}-${i}`} className="border-b border-border/70 px-4 py-3 text-muted">
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : null}
            </section>
          ))}

          <div className="mb-12 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Link href={primaryCta.href}>
              <Button variant="primary" size="lg" className="w-full sm:w-auto">
                {primaryCta.label}
              </Button>
            </Link>
            <Link href={secondaryCta.href}>
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                {secondaryCta.label}
              </Button>
            </Link>
            {landing.ctas ? null : (
              <Link href="/implementation">
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  See setup path
                </Button>
              </Link>
            )}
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
