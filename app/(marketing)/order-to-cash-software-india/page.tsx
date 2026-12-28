import type { Metadata } from "next";
import Link from "next/link";
import { DirectAnswerLead } from "@/components/aeo/DirectAnswerLead";
import { PillarCtaBand } from "@/components/seo/PillarCtaBand";
import { PillarJsonLd } from "@/components/seo/PillarJsonLd";
import { Button } from "@/components/ui/Button";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { Text } from "@/components/ui/Text";
import {
  ORDER_TO_CASH_FAQS,
  ORDER_TO_CASH_H1,
  ORDER_TO_CASH_META_DESCRIPTION,
  ORDER_TO_CASH_META_TITLE,
  ORDER_TO_CASH_OG_ALT,
  ORDER_TO_CASH_SOFTWARE,
} from "@/lib/order-to-cash-page";
import {
  ERP_DISTRIBUTORS_PATH,
  ORDER_TO_CASH_COMMERCIAL_PATH,
  ORDER_TO_CASH_GUIDE_PATH,
  PILLAR_DEMO_HREF,
  PILLAR_OG_IMAGE,
  PILLAR_PRICING_HREF,
  PILLAR_TRIAL_HREF,
} from "@/lib/pillar-pages";
import { canonicalUrl } from "@/lib/site";
import { TWITTER_HANDLE } from "@/lib/social";

const PATH = ORDER_TO_CASH_COMMERCIAL_PATH;
const LINK = "font-medium text-blue underline-offset-4 hover:underline";

const LOOP_ROWS = [
  ["Order capture", "WhatsApp message retyped into a sheet", "Captured in Sales and CRM. Quotation moves to sales order."],
  ["Credit check", "Checked after dispatch, or not at all", "Credit and ageing visible before goods leave."],
  ["Stock allocation", "Phone call or yesterday's sheet", "Sales order reserves stock at the right location."],
  ["Pick and dispatch", "Printout, message or call to the godown", "Warehouse picks against the reservation. Batch and FEFO where needed."],
  ["GST invoice and e-way bill", "Voucher typed later by accounts", "Generated from what actually shipped."],
  ["Receivable and collection", "Personal chat thread or separate sheet", "Receivables tied to the customer. Reminders sent after owner approval."],
  ["Finance and reporting", "Books updated after the day is closed", "Double-entry postings, bank reconciliation and GSTR data follow the same events."],
] as const;

export const metadata: Metadata = {
  title: ORDER_TO_CASH_META_TITLE,
  description: ORDER_TO_CASH_META_DESCRIPTION,
  alternates: { canonical: canonicalUrl(PATH) },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "en_IN",
    title: ORDER_TO_CASH_META_TITLE,
    description: ORDER_TO_CASH_META_DESCRIPTION,
    url: canonicalUrl(PATH),
    images: [{ ...PILLAR_OG_IMAGE, alt: ORDER_TO_CASH_OG_ALT }],
  },
  twitter: {
    card: "summary_large_image",
    site: TWITTER_HANDLE,
    title: ORDER_TO_CASH_META_TITLE,
    description: ORDER_TO_CASH_META_DESCRIPTION,
    images: [{ ...PILLAR_OG_IMAGE, alt: ORDER_TO_CASH_OG_ALT }],
  },
};

export default function OrderToCashSoftwareIndiaPage() {
  return (
    <main className="relative overflow-hidden bg-background pb-16 pt-24 md:pb-24 md:pt-44">
      <PillarJsonLd
        path={PATH}
        name={ORDER_TO_CASH_META_TITLE}
        description={ORDER_TO_CASH_META_DESCRIPTION}
        imageAlt={ORDER_TO_CASH_OG_ALT}
        breadcrumbName="Order to Cash Software"
        software={ORDER_TO_CASH_SOFTWARE}
        faqs={ORDER_TO_CASH_FAQS}
      />

      <div className="container relative z-10 mx-auto max-w-content px-5 sm:px-6">
        <article className="mx-auto max-w-3xl">
          <Text variant="label-uppercase" className="mb-4 text-muted-2">
            Standalone Company Operating System
          </Text>
          <Text variant="display-2" as="h1" className="mb-6 text-balance text-foreground">
            {ORDER_TO_CASH_H1}
          </Text>
          <DirectAnswerLead text="Zoveto is a standalone Company Operating System that runs the whole order-to-cash loop for Indian MSME distributors: order capture, credit check, multi-godown allocation, GST e-invoice and e-way bill, dispatch, receivables and the books, on one posted record. It replaces the split between Tally vouchers, Excel sheets and WhatsApp orders." />

          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Link href={PILLAR_TRIAL_HREF}>
              <Button variant="primary" size="lg" className="w-full sm:w-auto">
                Start your 14-day trial
              </Button>
            </Link>
            <Link href={PILLAR_DEMO_HREF}>
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                Book a founder-led demo
              </Button>
            </Link>
            <Link href={PILLAR_PRICING_HREF} className="self-center text-sm font-medium text-blue underline-offset-2 hover:underline">
              See plans
            </Link>
          </div>
          <Text variant="body-sm" as="p" className="mb-12 text-muted">
            Founder-led fit check of about 20 minutes. Bring one real order from your business.
          </Text>

          <section className="mb-12">
            <Text variant="heading-1" as="h2" className="mb-4 text-xl text-foreground md:text-2xl">
              What order to cash means for a distributor
            </Text>
            <Text variant="body-base" as="p" className="prose-justify mb-4 text-muted leading-relaxed">
              Order to cash is the chain from a customer&apos;s request to money in the bank: quotation, sales order,
              stock allocation, picking, dispatch, invoice, receivable and collection. For an Indian MSME distributor
              that chain usually starts on WhatsApp, continues in Excel, and only reaches the books when accounts types
              a voucher. Each handoff is a chance for quantity, rate, scheme or credit status to change.
            </Text>
            <Text variant="body-base" as="p" className="prose-justify mb-4 text-muted leading-relaxed">
              This page is the commercial view of that loop: how Zoveto runs each step as software. If you want the
              process itself, with a stage-by-stage checklist, read the{" "}
              <Link href={ORDER_TO_CASH_GUIDE_PATH} className={LINK}>
                order to cash process guide and checklist
              </Link>
              . Buyers searching for order to payment software, quotation to cash software, or sales order to GST
              invoice software are usually asking the same question: can one system carry the order from the first
              dealer request through collection without retyping.
            </Text>
            <Text variant="body-base" as="p" className="prose-justify mb-4 text-muted leading-relaxed">
              A distributor feels the loop most clearly on a busy morning. Three dealers send orders. Two salespeople
              check stock from different sheets. The godown picks what it can find. Accounts raises invoices after
              lunch. Finance starts collection calls from a list that is already a day old. Order to cash software
              exists to stop that reconstruction. The commercial test is simple: after dispatch, can sales, warehouse
              and accounts open the same order and see the same quantity, the same dealer and the same outstanding
              amount.
            </Text>
          </section>

          <section className="mb-12">
            <Text variant="heading-1" as="h2" className="mb-4 text-xl text-foreground md:text-2xl">
              The complete order-to-cash loop inside one Company OS
            </Text>
            <Text variant="body-base" as="p" className="prose-justify mb-8 text-muted leading-relaxed">
              In Zoveto each step posts to the same operating record. Sales, the godown and accounts see the same
              order in the same state. The seven steps below are the loop a distributor actually runs, from the first
              dealer message to money collected and posted.
            </Text>

            <Text variant="heading-2" as="h3" className="mb-3 text-lg text-foreground">
              1. Order capture without retyping WhatsApp orders
            </Text>
            <Text variant="body-base" as="p" className="prose-justify mb-6 text-muted leading-relaxed">
              The enquiry or dealer order is captured in Sales and CRM, from WhatsApp, email, phone or a field visit.
              A quotation moves to a sales order without retyping the list into a sheet. The customer, items, rates
              and promised date stay on that order, so the godown is not working from a forwarded screenshot. See{" "}
              <Link href="/crm-software-india" className={LINK}>
                B2B CRM for distributor orders
              </Link>
              .
            </Text>

            <Text variant="heading-2" as="h3" className="mb-3 text-lg text-foreground">
              2. Credit limit and ageing check before release
            </Text>
            <Text variant="body-base" as="p" className="prose-justify mb-6 text-muted leading-relaxed">
              Credit posture should be visible before goods leave, not only after finance reviews ageing reports.
              Sales and finance see the same ageing and limit position for the dealer, on the customer record sales
              already works from. A dealer who is already past credit days should not receive a fresh dispatch because
              the person confirming the order never opened the outstanding list.
            </Text>

            <Text variant="heading-2" as="h3" className="mb-3 text-lg text-foreground">
              3. Multi-godown stock allocation and batch or expiry picking
            </Text>
            <Text variant="body-base" as="p" className="prose-justify mb-6 text-muted leading-relaxed">
              The sales order reserves stock at the right location, so two salespeople cannot promise the same units.
              The warehouse picks and packs against that reservation, with barcode or QR scanning where used, and lot
              tracking with FIFO or FEFO where batches or expiry matter. If the pick is short, the reservation and the
              order still show the same variance, instead of a handwritten note at the gate. Read{" "}
              <Link href="/warehouse-management-system-india" className={LINK}>
                multi-godown warehouse management
              </Link>
              .
            </Text>

            <Text variant="heading-2" as="h3" className="mb-3 text-lg text-foreground">
              4. GST e-invoice and e-Way bill generation
            </Text>
            <Text variant="body-base" as="p" className="prose-justify mb-6 text-muted leading-relaxed">
              Dispatch generates the GST invoice, and the e-invoice and e-way bill where a GSP is configured, from the
              goods that actually shipped. That is the difference between billing software and order to cash software:
              the invoice is a result of the movement, not a second typing of the order. Zoveto prepares the documents.
              It does not file returns on the GST portal for you. Read{" "}
              <Link href="/gst-billing-software-india" className={LINK}>
                GST billing software connected to inventory
              </Link>
              .
            </Text>

            <Text variant="heading-2" as="h3" className="mb-3 text-lg text-foreground">
              5. Dispatch and proof of delivery
            </Text>
            <Text variant="body-base" as="p" className="prose-justify mb-6 text-muted leading-relaxed">
              Picked, dispatched and invoiced quantities stay together with the e-Way bill, LR and the delivery
              documents your team already tracks. The Dispatch vs GST Invoice Checklist on the templates hub covers
              this check in Excel. In Zoveto the dispatch and the invoice come from the same movement, so accounts is
              not typing a second quantity after the truck has left. If a dealer later disputes a shortage, the team
              can open the order and see what was picked, what left and what was billed.
            </Text>

            <Text variant="heading-2" as="h3" className="mb-3 text-lg text-foreground">
              6. Receivables ledger, payment reminders and reconciliation
            </Text>
            <Text variant="body-base" as="p" className="prose-justify mb-6 text-muted leading-relaxed">
              Receivables and overdue collections show up for finance and sales without a separate follow-up sheet.
              Alerts can flag overdue collections. Zovi, Zoveto&apos;s WhatsApp assistant, drafts payment reminders
              that are sent only after the owner replies YES. Double-entry postings and bank reconciliation follow the
              operational events. The collection list is tied to the customer, so a salesperson is not chasing a
              personal chat while finance looks at a different ageing report. See{" "}
              <Link href="/modules/finance" className={LINK}>
                finance and receivables on the same ledger
              </Link>{" "}
              and{" "}
              <Link href="/whatsapp" className={LINK}>
                Zovi on WhatsApp
              </Link>
              .
            </Text>

            <Text variant="heading-2" as="h3" className="mb-3 text-lg text-foreground">
              7. Margin and working-capital visibility
            </Text>
            <Text variant="body-base" as="p" className="prose-justify mb-6 text-muted leading-relaxed">
              Owners and finance teams see current operating numbers instead of waiting on exports. Command Center
              includes working-capital and inventory views, and can flag a quote that sold below cost. That matters
              when schemes, freight and overdue dealers are otherwise discovered after the goods have moved. Read{" "}
              <Link href="/command-center" className={LINK}>
                Command Center for owners
              </Link>
              .
            </Text>

            <div className="mb-4 overflow-x-auto rounded-2xl border border-border">
              <table className="min-w-[640px] w-full border-collapse text-left text-sm">
                <thead className="bg-card">
                  <tr>
                    <th className="border-b border-border px-3 py-3 font-semibold text-foreground">O2C step</th>
                    <th className="border-b border-border px-3 py-3 font-semibold text-foreground">Common disconnected pattern</th>
                    <th className="border-b border-border px-3 py-3 font-semibold text-foreground">With Zoveto</th>
                  </tr>
                </thead>
                <tbody className="text-muted">
                  {LOOP_ROWS.map(([step, before, after]) => (
                    <tr key={step}>
                      <td className="border-b border-border px-3 py-3">{step}</td>
                      <td className="border-b border-border px-3 py-3">{before}</td>
                      <td className="border-b border-border px-3 py-3">{after}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="mb-12">
            <Text variant="heading-1" as="h2" className="mb-4 text-xl text-foreground md:text-2xl">
              Why stitching an order-to-cash tool onto desktop vouchers and Excel breaks the loop
            </Text>
            <Text variant="body-base" as="p" className="prose-justify mb-4 text-muted leading-relaxed">
              Tally remains a desktop accounting voucher tool. It records the books after the fact. When orders,
              stock and dispatch live somewhere else, adding another app on top of that split does not close the loop.
              The usual breaks are:
            </Text>
            <ul className="mb-4 list-disc space-y-3 pl-5 text-muted leading-relaxed">
              <li>
                <strong className="text-foreground">Duplicate entry.</strong> The order is typed in chat, retyped in a
                sheet, then typed again as a voucher. Each re-entry is a chance for the quantity, rate or scheme to
                change.
              </li>
              <li>
                <strong className="text-foreground">Stock versus ledger drift.</strong> The godown count and the
                closing stock in the accounting file drift apart through pending GRNs, unposted dispatches, damage or
                unit mismatches.
              </li>
              <li>
                <strong className="text-foreground">Broken credit controls.</strong> Sales does not see the same
                ageing and limit posture as finance, so holds are too late or too blunt.
              </li>
              <li>
                <strong className="text-foreground">Invoice versus dispatch mismatch.</strong> Short picks and
                substitutions are settled on paper, and the invoice is typed later from a different quantity.
              </li>
            </ul>
            <Text variant="body-base" as="p" className="prose-justify mb-4 text-muted leading-relaxed">
              Zoveto replaces the whole stack, desktop vouchers, spreadsheets and WhatsApp threads, with one Company
              OS where each order-to-cash step posts to the same record. Adding a billing app, a stock sheet or a
              collection tracker on top of that split still leaves three records to reconcile. The{" "}
              <Link href="/migrate-from-tally" className={LINK}>
                migration guide from Tally to one Company OS
              </Link>{" "}
              covers masters, opening balances and a clean cutover date.
            </Text>
          </section>

          <section className="mb-12">
            <Text variant="heading-1" as="h2" className="mb-4 text-xl text-foreground md:text-2xl">
              Who it is for
            </Text>
            <Text variant="body-base" as="p" className="prose-justify mb-4 text-muted leading-relaxed">
              This page is for distributors, stockists and traders whose orders move through WhatsApp and Excel before
              anyone posts the books. It is also for businesses where the invoice is entered after dispatch and
              sometimes differs from what shipped, and for teams that want one view of open orders, dispatches,
              overdue receivables and the books.
            </Text>
            <Text variant="body-base" as="p" className="prose-justify mb-4 text-muted leading-relaxed">
              Teams that already run more than one godown, more than one salesperson, or more than one GSTIN usually
              need this loop on one record. The same is true when dealer credit is material to cash, or when month-end
              is spent matching dispatch notes to invoices. If you are evaluating a full distributor ERP, start with{" "}
              <Link href={ERP_DISTRIBUTORS_PATH} className={LINK}>
                ERP for MSME distributors in India
              </Link>
              . The educational article on{" "}
              <Link href="/blog/erp-for-msme-distributors-india" className={LINK}>
                ERP for MSME distributors in India
              </Link>{" "}
              covers the same ICP in teaching form. For short shipments and overdue dealers, read{" "}
              <Link href="/blog/partial-dispatch-backorder-management-distributors-india" className={LINK}>
                partial dispatch and backorder management
              </Link>{" "}
              and{" "}
              <Link href="/blog/dealer-credit-limit-overdue-receivables-control-india" className={LINK}>
                dealer credit limits and overdue receivables
              </Link>
              . If you run a single counter with a handful of SKUs and only need
              voucher accounting, a simpler billing tool will likely serve you better, and we will tell you that on
              the first call.
            </Text>
          </section>

          <section className="mb-12">
            <Text variant="heading-1" as="h2" className="mb-4 text-xl text-foreground md:text-2xl">
              Free checks for your order-to-cash loop
            </Text>
            <Text variant="body-base" as="p" className="prose-justify mb-4 text-muted leading-relaxed">
              Download the{" "}
              <Link href="/templates" className={LINK}>
                free Excel templates for Indian distributors
              </Link>{" "}
              and check your own loop before you switch:
            </Text>
            <ul className="mb-4 list-disc space-y-2 pl-5 text-muted leading-relaxed">
              <li>
                <strong className="text-foreground">Dealer Credit Outstanding and Follow-Up Tracker:</strong> open
                invoices, due dates, overdue days and ageing buckets.
              </li>
              <li>
                <strong className="text-foreground">Dispatch vs GST Invoice Checklist:</strong> picked, dispatched and
                invoiced quantities, e-Way bill, LR and proof of delivery.
              </li>
              <li>
                <strong className="text-foreground">Books vs Godown Stock Reconciliation Sheet:</strong> closing stock
                in the books versus the physical godown count.
              </li>
            </ul>
          </section>

          <section className="mb-4 space-y-6" aria-labelledby="faq-heading">
            <Text variant="heading-1" as="h2" id="faq-heading" className="text-xl text-foreground">
              Frequently asked questions
            </Text>
            <FaqAccordion items={ORDER_TO_CASH_FAQS} idPrefix="seo-order-to-cash-software-india" />
          </section>

          <PillarCtaBand
            heading="Bring one real order to a 20-minute founder-led walkthrough."
            body="Start a 14-day trial on the plan you choose, or book a demo and walk one live order from capture through collection. See plans when you are ready to compare options."
          />
        </article>
      </div>
    </main>
  );
}
