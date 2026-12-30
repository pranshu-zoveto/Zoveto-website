import type { Metadata } from "next";
import Link from "next/link";
import { Download, FileSpreadsheet } from "lucide-react";
import { DirectAnswerLead } from "@/components/aeo/DirectAnswerLead";
import { BreadcrumbSchema } from "@/components/seo/BreadcrumbSchema";
import { FAQPageSchema } from "@/components/seo/FAQPageSchema";
import { TemplatesItemListSchema } from "@/components/seo/TemplatesItemListSchema";
import { buttonVariants } from "@/components/ui/button-variants";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { Text } from "@/components/ui/Text";
import { EXCEL_TEMPLATES, EXCEL_TEMPLATES_PATH } from "@/lib/excel-templates";
import { EARLY_ACCESS_CTA_HREF, TRIAL_CTA_LABEL } from "@/lib/marketing-cta";
import { canonicalUrl } from "@/lib/site";
import { cn } from "@/lib/utils";

const PATH = EXCEL_TEMPLATES_PATH;
const DEMO_CTA_LABEL = "Book a Demo";

const faqs = [
  {
    q: "Are these Excel templates free to download?",
    a: "Yes. Each workbook is free to download and use. The download starts immediately, with no email or WhatsApp form in front of the file.",
  },
  {
    q: "Do I need to share an email address or WhatsApp number?",
    a: "No. The three templates are open downloads. You can save the .xlsx file and use it in Excel or another spreadsheet app that opens Excel workbooks.",
  },
  {
    q: "What is inside each template?",
    a: "Each file has an instructions sheet, formulas that calculate automatically, dropdowns for common reasons and statuses, a working register, and a summary sheet. Sample rows are marked [Example Data] so you can replace them with your own records.",
  },
  {
    q: "Are the sample rows real business records?",
    a: "No. Sample rows inside each file are labelled [Example Data] and are not real business records.",
  },
  {
    q: "When should a team move beyond Excel?",
    a: "Excel is a good place to start. It gets harder when orders come in on WhatsApp, stock moves across more than one godown, and several people update different files. At that point, the check you run at month end is only as good as the last person who updated the sheet.",
  },
];

export const metadata: Metadata = {
  title: "Free Excel Templates for Indian Distributors | Zoveto",
  description:
    "Free Excel templates for Indian distributors: books vs godown stock reconciliation, dealer outstanding follow-up and dispatch vs GST invoice check.",
  alternates: { canonical: canonicalUrl(PATH) },
  openGraph: {
    title: "Free Excel Templates for Indian Distributors | Zoveto",
    description:
      "Free Excel templates for Indian distributors: books vs godown stock reconciliation, dealer outstanding follow-up and dispatch vs GST invoice check.",
    url: canonicalUrl(PATH),
    images: [{ url: "/og/zoveto-og-1200x630.png", width: 1200, height: 630, alt: "Zoveto: one operating system for distributors and manufacturers" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Excel Templates for Indian Distributors | Zoveto",
    description:
      "Free Excel templates for books vs godown stock, dealer outstanding follow-up, and dispatch vs GST invoice checks.",
    images: [{ url: "/og/zoveto-og-1200x630.png", width: 1200, height: 630, alt: "Zoveto: one operating system for distributors and manufacturers" }],
  },
};

export default function TemplatesPage() {
  return (
    <main className="relative overflow-hidden bg-background pb-16 pt-24 md:pb-24 md:pt-44">
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Excel templates", path: PATH },
        ]}
      />
      <TemplatesItemListSchema />
      <FAQPageSchema faqs={faqs} url={canonicalUrl(PATH)} />

      <div className="container relative z-10 mx-auto max-w-content px-4 sm:px-6">
        <header className="mx-auto mb-10 max-w-3xl text-center md:mb-14">
          <Text variant="label-uppercase" className="mb-4 text-muted-2">
            Free Excel templates
          </Text>
          <Text variant="display-2" as="h1" className="mb-6 text-balance text-foreground">
            Free Excel Templates for Indian Distributors and Traders
          </Text>
          <DirectAnswerLead text="These three Excel templates help Indian distributors, traders and spare parts businesses catch gaps between the books, the godown, dealer credit and GST invoices. Each file is free to download and use, with no email or WhatsApp gate." />
          <Text variant="body-lg" as="p" className="mx-auto max-w-2xl text-pretty text-muted">
            Most Indian distributors, traders and spare parts businesses currently keep their accounts in Tally and their
            daily operations in Excel and WhatsApp. That works, until the godown count stops matching the books, dealer
            payments slip past their credit days, or goods leave the godown before the GST invoice is raised.
          </Text>
          <Text variant="body-lg" as="p" className="mx-auto mt-4 max-w-2xl text-pretty text-muted">
            These three Excel templates help you catch those gaps with a simple, repeatable check. Each one comes with
            an instructions sheet, formulas that calculate automatically, dropdowns for common reasons and statuses, and
            a summary sheet. They are free to download and use.
          </Text>
        </header>

        <section className="mx-auto flex max-w-4xl flex-col gap-6" aria-labelledby="templates-list-heading">
          <h2 id="templates-list-heading" className="sr-only">
            Downloadable Excel templates
          </h2>
          {EXCEL_TEMPLATES.map((template) => (
            <article
              key={template.slug}
              id={template.slug}
              className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6 md:p-8"
            >
              <div className="mb-5 flex items-start gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue/20 bg-blue-light text-blue">
                  <FileSpreadsheet className="h-5 w-5" aria-hidden />
                </div>
                <div className="min-w-0">
                  <Text as="h3" variant="heading-1" className="text-xl text-foreground">
                    {template.title}
                  </Text>
                  <p className="mt-1 text-sm text-muted">{template.summary}</p>
                </div>
              </div>

              <Text variant="body-md" as="p" className="text-pretty text-muted">
                {template.solves}
              </Text>

              <div className="mt-6">
                <p className="mb-3 text-sm font-semibold text-foreground">What is inside</p>
                <ul className="space-y-2 text-sm leading-relaxed text-muted">
                  {template.insides.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue" aria-hidden />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href={template.href}
                  download={template.fileName}
                  className={cn(buttonVariants({ variant: "primary", size: "lg" }), "w-full gap-2 sm:w-auto")}
                >
                  <Download className="h-4 w-4" aria-hidden />
                  {template.downloadLabel}
                </a>
                <p className="text-xs text-muted">Excel workbook, free download, no signup required.</p>
              </div>
            </article>
          ))}
        </section>

        <section className="mx-auto mt-14 max-w-3xl" aria-labelledby="related-tools-heading">
          <Text variant="heading-1" as="h2" id="related-tools-heading" className="mb-4 text-xl text-foreground">
            Related free tools
          </Text>
          <ul className="space-y-3 text-sm">
            <li>
              <Link href="/reorder-point-calculator" className="font-medium text-blue underline-offset-4 hover:underline">
                Reorder Point Calculator
              </Link>
              <span className="text-muted">: set a simple SKU reorder rule from daily sales, lead time and safety stock.</span>
            </li>
            <li>
              <Link href="/owner-dependency-score" className="font-medium text-blue underline-offset-4 hover:underline">
                Owner Dependency Score
              </Link>
              <span className="text-muted">: see how much of the business still runs through the owner.</span>
            </li>
            <li>
              <Link href="/erp-software-distributors-india" className="font-medium text-blue underline-offset-4 hover:underline">
                ERP for MSME distributors in India
              </Link>
              <span className="text-muted">: the standalone Company Operating System page for distributors and stockists.</span>
            </li>
            <li>
              <Link href="/order-to-cash-software-india" className="font-medium text-blue underline-offset-4 hover:underline">
                Order to cash software for distributors
              </Link>
              <span className="text-muted">: how orders, credit, dispatch, GST invoices and collections stay on one record.</span>
            </li>
            <li>
              <Link href="/blog/multi-godown-inventory-reconciliation-india" className="font-medium text-blue underline-offset-4 hover:underline">
                Multi-godown stock reconciliation
              </Link>
              <span className="text-muted">: how to count by location and name every books vs godown variance.</span>
            </li>
            <li>
              <Link href="/blog/dealer-credit-limit-overdue-receivables-control-india" className="font-medium text-blue underline-offset-4 hover:underline">
                Dealer credit limits and overdue receivables
              </Link>
              <span className="text-muted">: credit hold, ageing and follow-up before the next dispatch.</span>
            </li>
          </ul>
        </section>

        <section
          className="mx-auto mt-14 max-w-3xl rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6 md:p-8"
          aria-labelledby="spreadsheet-limit-heading"
        >
          <Text variant="heading-1" as="h2" id="spreadsheet-limit-heading" className="mb-4 text-xl text-foreground">
            When the spreadsheet stops keeping up
          </Text>
          <Text variant="body-md" as="p" className="text-pretty text-muted">
            Excel is a good place to start. It gets harder when orders come in on WhatsApp, stock moves across more than
            one godown, and several people update different files. At that point, the check you run at month end is only
            as good as the last person who updated the sheet.
          </Text>
          <Text variant="body-md" as="p" className="mt-4 text-pretty text-muted">
            Zoveto is a Company Operating System for Indian manufacturers, distributors and traders. It connects sales,
            inventory, warehouse, finance and GST in one place, so a sales order, a warehouse pick and a GST invoice can
            share the same posted record. It runs as a standalone Company Operating System, including the books.
          </Text>
          <Text variant="body-md" as="p" className="mt-4 text-pretty text-muted">
            Want us to check one of your products with you? Book a 20-minute demo:{" "}
            <Link href="/contact#demo" className="font-medium text-blue underline-offset-4 hover:underline">/contact#demo</Link>
          </Text>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link
              href={EARLY_ACCESS_CTA_HREF}
              className={cn(buttonVariants({ variant: "primary", size: "lg" }), "w-full sm:w-auto")}
            >
              {DEMO_CTA_LABEL}
            </Link>
            <Link
              href={EARLY_ACCESS_CTA_HREF}
              className={cn(buttonVariants({ variant: "outline", size: "lg" }), "w-full sm:w-auto")}
            >
              {TRIAL_CTA_LABEL}
            </Link>
          </div>
        </section>

        <section className="mx-auto mt-14 max-w-3xl space-y-6" aria-labelledby="templates-faq-heading">
          <Text variant="heading-1" as="h2" id="templates-faq-heading" className="text-xl text-foreground">
            Frequently asked questions
          </Text>
          <FaqAccordion items={faqs} idPrefix="templates" />
        </section>
      </div>
    </main>
  );
}
