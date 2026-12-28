import type { Metadata } from "next";
import Link from "next/link";
import { DirectAnswerLead } from "@/components/aeo/DirectAnswerLead";
import { PillarCtaBand } from "@/components/seo/PillarCtaBand";
import { PillarJsonLd } from "@/components/seo/PillarJsonLd";
import { Button } from "@/components/ui/Button";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { Text } from "@/components/ui/Text";
import {
  ERP_DISTRIBUTORS_FAQS,
  ERP_DISTRIBUTORS_H1,
  ERP_DISTRIBUTORS_META_DESCRIPTION,
  ERP_DISTRIBUTORS_META_TITLE,
  ERP_DISTRIBUTORS_OG_ALT,
  ERP_DISTRIBUTORS_SOFTWARE,
} from "@/lib/erp-distributors-page";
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

const PATH = ERP_DISTRIBUTORS_PATH;
const LINK = "font-medium text-blue underline-offset-4 hover:underline";

export const metadata: Metadata = {
  title: ERP_DISTRIBUTORS_META_TITLE,
  description: ERP_DISTRIBUTORS_META_DESCRIPTION,
  alternates: { canonical: canonicalUrl(PATH) },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "en_IN",
    title: ERP_DISTRIBUTORS_META_TITLE,
    description: ERP_DISTRIBUTORS_META_DESCRIPTION,
    url: canonicalUrl(PATH),
    images: [{ ...PILLAR_OG_IMAGE, alt: ERP_DISTRIBUTORS_OG_ALT }],
  },
  twitter: {
    card: "summary_large_image",
    site: TWITTER_HANDLE,
    title: ERP_DISTRIBUTORS_META_TITLE,
    description: ERP_DISTRIBUTORS_META_DESCRIPTION,
    images: [{ ...PILLAR_OG_IMAGE, alt: ERP_DISTRIBUTORS_OG_ALT }],
  },
};

export default function ErpSoftwareDistributorsIndiaPage() {
  return (
    <main className="relative overflow-hidden bg-background pb-16 pt-24 md:pb-24 md:pt-44">
      <PillarJsonLd
        path={PATH}
        name={ERP_DISTRIBUTORS_META_TITLE}
        description={ERP_DISTRIBUTORS_META_DESCRIPTION}
        imageAlt={ERP_DISTRIBUTORS_OG_ALT}
        breadcrumbName="ERP for MSME Distributors"
        software={ERP_DISTRIBUTORS_SOFTWARE}
        faqs={ERP_DISTRIBUTORS_FAQS}
      />

      <div className="container relative z-10 mx-auto max-w-content px-5 sm:px-6">
        <article className="mx-auto max-w-3xl">
          <Text variant="label-uppercase" className="mb-4 text-muted-2">
            Standalone Company Operating System
          </Text>
          <Text variant="display-2" as="h1" className="mb-6 text-balance text-foreground">
            {ERP_DISTRIBUTORS_H1}
          </Text>
          <DirectAnswerLead text="Zoveto is a standalone Company Operating System for Indian MSME distributors, stockists and traders. Orders, credit checks, multi-godown stock, dispatch, GST billing, collections and the books run on one posted record, replacing the split between Tally vouchers, Excel sheets and WhatsApp threads." />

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
              Why growing MSME distributors outgrow Tally, Excel and WhatsApp
            </Text>
            <Text variant="body-base" as="p" className="prose-justify mb-4 text-muted leading-relaxed">
              Most MSME distributors in India already have accounting software. The books sit in Tally, stock sits in
              one or more Excel sheets, and orders arrive on WhatsApp. That holds while one person can keep the whole
              day in their head. It slips when several people touch the same order, stock sits in more than one godown,
              and month-end reconciliation takes days.
            </Text>
            <Text variant="body-base" as="p" className="prose-justify mb-6 text-muted leading-relaxed">
              Tally is a desktop accounting voucher tool. It records entries. It was not built to run orders, godowns,
              dispatch and collections as one operating loop. As the business grows, that operational work moves into
              spreadsheets and chat, and the three records drift apart. Sales confirms a dealer order from a phone
              call. The godown picks from a printout. Accounts types the invoice later. The owner finds the gap at
              month end, when the books, the physical count and the outstanding list no longer agree.
            </Text>
            <Text variant="body-base" as="p" className="prose-justify mb-8 text-muted leading-relaxed">
              Growing distributors, stockists and traders usually feel the break in the same places. Stock is promised
              twice. Credit is checked after the truck has left. GST documents are typed from a quantity that nobody
              can match to the pick. Collections live in a salesperson&apos;s chat. The work is not careless. It is
              what happens when each step writes to a different record.
            </Text>

            <Text variant="heading-2" as="h3" className="mb-3 text-lg text-foreground">
              Multi-godown stock that disagrees
            </Text>
            <Text variant="body-base" as="p" className="prose-justify mb-6 text-muted leading-relaxed">
              One godown thinks it can ship while another has already committed the same stock. Transfers become
              emergency trips. A{" "}
              <Link href="/warehouse-management-system-india" className={LINK}>
                warehouse management system for multi-godown stock
              </Link>{" "}
              only helps if reservations, picks and transfers post to the same location record sales is looking at.
            </Text>

            <Text variant="heading-2" as="h3" className="mb-3 text-lg text-foreground">
              The same stock promised twice
            </Text>
            <Text variant="body-base" as="p" className="prose-justify mb-6 text-muted leading-relaxed">
              Two salespeople confirm the same units to two dealers because availability is checked by phone or from
              yesterday&apos;s sheet. By the time the godown opens the order, one dealer is already waiting and the
              other has been promised a date the stock cannot meet.
            </Text>

            <Text variant="heading-2" as="h3" className="mb-3 text-lg text-foreground">
              Credit limits checked too late
            </Text>
            <Text variant="body-base" as="p" className="prose-justify mb-6 text-muted leading-relaxed">
              Sales does not see the same ageing and limit posture as finance, so holds come too late or are too
              blunt. A dealer who is already overdue can still get goods released because the person confirming the
              order never saw the outstanding list.
            </Text>

            <Text variant="heading-2" as="h3" className="mb-3 text-lg text-foreground">
              GST e-invoicing and e-Way bills typed after dispatch
            </Text>
            <Text variant="body-base" as="p" className="prose-justify mb-6 text-muted leading-relaxed">
              A short pick or substitution is settled on paper at the gate, and accounts types the invoice later from
              a different quantity. The e-invoice and e-way bill then follow the typed voucher, not the goods that
              actually left.
            </Text>

            <Text variant="heading-2" as="h3" className="mb-3 text-lg text-foreground">
              Schemes and margins tracked in side sheets
            </Text>
            <Text variant="body-base" as="p" className="prose-justify mb-6 text-muted leading-relaxed">
              Discounts and schemes live in inboxes and side sheets, and margin leakage shows up after the goods have
              moved. FMCG readers can see how beats, schemes and claims sit on the same loop on the{" "}
              <Link href="/industries/cosmetics-fmcg" className={LINK}>
                cosmetics and FMCG distribution
              </Link>{" "}
              page.
            </Text>

            <Text variant="heading-2" as="h3" className="mb-3 text-lg text-foreground">
              Dispatch and collections chased on WhatsApp
            </Text>
            <Text variant="body-base" as="p" className="prose-justify mb-4 text-muted leading-relaxed">
              Overdue amounts sit in a salesperson&apos;s WhatsApp thread instead of a list tied to the customer.
              Dispatch confirmation is a photo of a bilty. Nobody can open one customer record and see the open order,
              the last dispatch and the unpaid invoices together. The owner then spends the evening matching three
              versions of the same day: the chat, the sheet and the voucher. That is the point at which a distributor
              has outgrown the split, even if Tally still produces a trial balance.
            </Text>
          </section>

          <section className="mb-12">
            <Text variant="heading-1" as="h2" className="mb-4 text-xl text-foreground md:text-2xl">
              One Company Operating System for the whole distribution business
            </Text>
            <Text variant="body-base" as="p" className="prose-justify mb-8 text-muted leading-relaxed">
              In Zoveto each step posts to the same operating record, so the next person sees what actually happened
              instead of asking on WhatsApp. A distributor&apos;s day is a chain of small promises: a dealer asks for
              stock, sales confirms a rate, the godown picks, a truck leaves, an invoice goes out and someone has to
              collect. The Company OS keeps that chain on one record from enquiry to the books.
            </Text>

            <Text variant="heading-2" as="h3" className="mb-3 text-lg text-foreground">
              Order-to-cash
            </Text>
            <Text variant="body-base" as="p" className="prose-justify mb-6 text-muted leading-relaxed">
              Enquiry or dealer order is captured in Sales and CRM from WhatsApp, email, phone or a field visit. The
              sales order reserves stock at the right depot. Dispatch generates the GST invoice. Receivables and
              overdue collections show up for finance and sales. Read how Zoveto runs this loop as{" "}
              <Link href={ORDER_TO_CASH_COMMERCIAL_PATH} className={LINK}>
                order to cash software for distributors
              </Link>
              , or start with the{" "}
              <Link href={ORDER_TO_CASH_GUIDE_PATH} className={LINK}>
                order to cash process guide
              </Link>
              .
            </Text>

            <Text variant="heading-2" as="h3" className="mb-3 text-lg text-foreground">
              Multi-godown warehouse management
            </Text>
            <Text variant="body-base" as="p" className="prose-justify mb-6 text-muted leading-relaxed">
              Stock is kept by location. A confirmed sales order reserves stock at the right depot. The warehouse
              picks and packs against that reservation, with barcode or QR scanning where you use it. Lot tracking
              with FIFO or FEFO covers goods that expire. See{" "}
              <Link href="/warehouse-management-system-india" className={LINK}>
                warehouse management system for multi-godown stock
              </Link>{" "}
              and the{" "}
              <Link href="/modules/wms" className={LINK}>
                WMS module
              </Link>
              .
            </Text>

            <Text variant="heading-2" as="h3" className="mb-3 text-lg text-foreground">
              Procurement and reorder
            </Text>
            <Text variant="body-base" as="p" className="prose-justify mb-6 text-muted leading-relaxed">
              Low-stock rules raise a purchase request from the reorder point inventory already uses. Spend over a set
              amount routes to the owner before a vendor PO goes out. Receipts and bills keep the PO line, vendor,
              quantity and receiver. See{" "}
              <Link href="/modules/procurement" className={LINK}>
                procurement and reorder
              </Link>{" "}
              and the free{" "}
              <Link href="/reorder-point-calculator" className={LINK}>
                reorder point calculator
              </Link>
              .
            </Text>

            <Text variant="heading-2" as="h3" className="mb-3 text-lg text-foreground">
              GST billing and statutory accounting
            </Text>
            <Text variant="body-base" as="p" className="prose-justify mb-6 text-muted leading-relaxed">
              GST invoices, and e-invoices and e-way bills where a GSP is configured, are generated from the goods
              that actually shipped. Double-entry postings, P&amp;L, GSTR-1 and GSTR-3B data and bank reconciliation
              follow the operational events. Zoveto prepares the documents. It does not file returns on the GST portal
              for you. Read{" "}
              <Link href="/gst-billing-software-india" className={LINK}>
                GST billing software connected to inventory
              </Link>
              .
            </Text>

            <Text variant="heading-2" as="h3" className="mb-3 text-lg text-foreground">
              Field sales and CRM
            </Text>
            <Text variant="body-base" as="p" className="prose-justify mb-6 text-muted leading-relaxed">
              Beat plans, My Day, field visits and van day close sit with the same customer record sales already uses.
              Quotes can see stock, approved prices and finance status before a dealer is promised a date. See the{" "}
              <Link href="/modules/crm" className={LINK}>
                CRM module
              </Link>{" "}
              and{" "}
              <Link href="/crm-software-india" className={LINK}>
                B2B CRM software for Indian traders
              </Link>
              .
            </Text>

            <Text variant="heading-2" as="h3" className="mb-3 text-lg text-foreground">
              Built-in AI with owner approval
            </Text>
            <Text variant="body-base" as="p" className="prose-justify mb-4 text-muted leading-relaxed">
              Owners can ask Zovi, Zoveto&apos;s assistant on WhatsApp, for today&apos;s stock, open orders or overdue
              receivables, and every figure comes from the posted records. Zovi drafts payment reminders that are sent
              only after the owner replies YES. The assistant does not invent a number from chat history. It reads the
              same posted stock, order and receivable records the warehouse and finance teams already use. Read{" "}
              <Link href="/ai-business-automation-india" className={LINK}>
                AI business automation for Indian SMBs
              </Link>
              .
            </Text>
          </section>

          <section className="mb-12">
            <Text variant="heading-1" as="h2" className="mb-4 text-xl text-foreground md:text-2xl">
              How Zoveto compares with the tools distributors usually consider
            </Text>
            <Text variant="body-base" as="p" className="prose-justify mb-6 text-muted leading-relaxed">
              Compare by the job to be done. A growing MSME distributor usually looks at desktop accounting vouchers,
              a bundle of connected apps, or a customization-heavy ERP. The useful question is whether orders, stock,
              dispatch, GST invoices and collections stay on one record.
            </Text>
            <div className="mb-6 overflow-x-auto rounded-2xl border border-border">
              <table className="min-w-[720px] w-full border-collapse text-left text-sm">
                <thead className="bg-card">
                  <tr>
                    <th className="border-b border-border px-3 py-3 font-semibold text-foreground">What distributors need</th>
                    <th className="border-b border-border px-3 py-3 font-semibold text-foreground">Desktop accounting vouchers (TallyPrime)</th>
                    <th className="border-b border-border px-3 py-3 font-semibold text-foreground">Stitched app bundles (Zoho)</th>
                    <th className="border-b border-border px-3 py-3 font-semibold text-foreground">Customization-heavy ERPs (Odoo)</th>
                    <th className="border-b border-border px-3 py-3 font-semibold text-foreground">Zoveto, standalone Company OS</th>
                  </tr>
                </thead>
                <tbody className="text-muted">
                  <tr>
                    <td className="border-b border-border px-3 py-3">Orders, stock, dispatch, GST invoice and collections on one record</td>
                    <td className="border-b border-border px-3 py-3">Records accounting vouchers. Operational steps usually move to Excel and WhatsApp.</td>
                    <td className="border-b border-border px-3 py-3">Modular apps such as Books, Inventory and CRM, connected by sync rather than one operational spine.</td>
                    <td className="border-b border-border px-3 py-3">Broad modular suite. Distributor workflows often need partner configuration.</td>
                    <td className="border-b border-border px-3 py-3">One posted record from enquiry to collection.</td>
                  </tr>
                  <tr>
                    <td className="border-b border-border px-3 py-3">Multi-godown warehouse execution</td>
                    <td className="border-b border-border px-3 py-3">Basic inventory inside accounting.</td>
                    <td className="border-b border-border px-3 py-3">Limited warehouse zone execution for pick, pack and dispatch.</td>
                    <td className="border-b border-border px-3 py-3">Available, often configured per project.</td>
                    <td className="border-b border-border px-3 py-3">Multi-location stock, reservations, pick-pack-dispatch tied to orders and invoices.</td>
                  </tr>
                  <tr>
                    <td className="border-b border-border px-3 py-3">Dealer credit and receivables follow-up</td>
                    <td className="border-b border-border px-3 py-3">Ledger view after the voucher.</td>
                    <td className="border-b border-border px-3 py-3">Split across apps.</td>
                    <td className="border-b border-border px-3 py-3">Depends on configuration.</td>
                    <td className="border-b border-border px-3 py-3">Credit posture visible before goods leave. Receivables tied to the customer.</td>
                  </tr>
                  <tr>
                    <td className="border-b border-border px-3 py-3">Setup effort</td>
                    <td className="border-b border-border px-3 py-3">Familiar to accountants.</td>
                    <td className="border-b border-border px-3 py-3">Several apps to connect and maintain.</td>
                    <td className="border-b border-border px-3 py-3">Partner customization and major-version upgrade friction.</td>
                    <td className="border-b border-border px-3 py-3">Out-of-the-box distributor operations with built-in AI and founder-led implementation.</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-3">Best fit</td>
                    <td className="px-3 py-3">Businesses that only need voucher accounting.</td>
                    <td className="px-3 py-3">Teams comfortable running several connected apps.</td>
                    <td className="px-3 py-3">Teams with a partner budget for customization.</td>
                    <td className="px-3 py-3">Growing MSME distributors replacing Tally, Excel and WhatsApp.</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <Text variant="body-base" as="p" className="prose-justify mb-4 text-muted leading-relaxed">
              Read the detailed comparisons:{" "}
              <Link href="/compare/tally-vs-zoveto" className={LINK}>
                Tally vs Zoveto
              </Link>
              ,{" "}
              <Link href="/compare/zoho-vs-zoveto" className={LINK}>
                Zoho vs Zoveto
              </Link>
              ,{" "}
              <Link href="/compare/odoo-vs-zoveto" className={LINK}>
                Odoo vs Zoveto
              </Link>{" "}
              and{" "}
              <Link href="/tally-alternative-india" className={LINK}>
                Tally alternatives for growing Indian businesses
              </Link>
              .
            </Text>
            <Text variant="body-base" as="p" className="prose-justify mb-4 text-muted leading-relaxed">
              If you run a single counter with a handful of SKUs and only need voucher accounting, a simpler billing
              tool will likely serve you better, and we will tell you that on the first call.
            </Text>
          </section>

          <section className="mb-12">
            <Text variant="heading-1" as="h2" className="mb-4 text-xl text-foreground md:text-2xl">
              Moving from Tally and Excel to Zoveto without stopping operations
            </Text>
            <Text variant="body-base" as="p" className="prose-justify mb-6 text-muted leading-relaxed">
              The move is a full cutover to one Company OS, including the books. Past years stay available as a
              read-only archive for audits and old queries. The{" "}
              <Link href="/migrate-from-tally" className={LINK}>
                how to migrate from Tally to one Company OS
              </Link>{" "}
              guide covers the export pack in more detail. Teams whose operations still live in sheets can also read{" "}
              <Link href="/migrate-from-excel" className={LINK}>
                how to move from Excel to an ERP
              </Link>
              . The{" "}
              <Link href="/implementation" className={LINK}>
                implementation path
              </Link>{" "}
              explains how a rollout is scoped.
            </Text>
            <ol className="mb-4 list-decimal space-y-4 pl-5 text-muted leading-relaxed">
              <li>
                <strong className="text-foreground">Fit check and scope.</strong> Map current tools, branch and godown
                count, team roles and the first operating loop, for example enquiry to dispatch.
              </li>
              <li>
                <strong className="text-foreground">Export the masters and opening position.</strong> Ledgers, customer
                and supplier masters with GSTIN, stock items with HSN and GST rate, closing stock by item, godown and
                batch, open receivables and payables bill by bill, and the trial balance on the cutover date.
              </li>
              <li>
                <strong className="text-foreground">Pick a clean cutover date.</strong> Prefer the first day of a
                month, or 1 April, so GSTR-1 and GSTR-3B for a period stay in one system. Avoid a heavy dispatch
                season or a GST return week.
              </li>
              <li>
                <strong className="text-foreground">Recreate GST settings.</strong> Every GSTIN with its state, HSN
                codes and rates, and a new invoice series per GSTIN that cannot clash with numbers already issued.
              </li>
              <li>
                <strong className="text-foreground">Import and review.</strong> Practical templates and review support
                for items, customers, stock and ledgers.
              </li>
              <li>
                <strong className="text-foreground">Go live on one record.</strong> Orders, stock, dispatch, GST
                invoices, collections and the books post in Zoveto.
              </li>
              <li>
                <strong className="text-foreground">Team onboarding by role.</strong> Owners, sales, warehouse,
                finance and admins learn their daily views.
              </li>
            </ol>
          </section>

          <section className="mb-12">
            <Text variant="heading-1" as="h2" className="mb-4 text-xl text-foreground md:text-2xl">
              Free Excel checks before you switch
            </Text>
            <Text variant="body-base" as="p" className="prose-justify mb-4 text-muted leading-relaxed">
              Before you change systems, use the{" "}
              <Link href="/templates" className={LINK}>
                free Excel templates for Indian distributors
              </Link>{" "}
              to see where the books, the godown, dealer credit and GST invoices disagree. The three live workbooks
              are:
            </Text>
            <ul className="mb-4 list-disc space-y-2 pl-5 text-muted leading-relaxed">
              <li>Books vs Godown Stock Reconciliation Sheet</li>
              <li>Dealer Credit Outstanding and Follow-Up Tracker</li>
              <li>Dispatch vs GST Invoice Checklist</li>
            </ul>
            <Text variant="body-base" as="p" className="prose-justify mb-4 text-muted leading-relaxed">
              Download them from the templates hub so each file comes with the instructions and the check it is meant
              to run. Use the books versus godown sheet when closing stock and the physical count disagree. Use the
              dealer tracker when outstanding lives in a notebook or a chat. Use the dispatch checklist when picked,
              dispatched and invoiced quantities no longer match. The educational guide on{" "}
              <Link href="/blog/erp-for-msme-distributors-india" className={LINK}>
                ERP for MSME distributors in India
              </Link>{" "}
              covers the same operating problems in more teaching detail. For location-wise counts, pending
              balances and dealer holds, read{" "}
              <Link href="/blog/multi-godown-inventory-reconciliation-india" className={LINK}>
                multi-godown stock reconciliation
              </Link>
              ,{" "}
              <Link href="/blog/partial-dispatch-backorder-management-distributors-india" className={LINK}>
                partial dispatch and backorder management
              </Link>{" "}
              and{" "}
              <Link href="/blog/dealer-credit-limit-overdue-receivables-control-india" className={LINK}>
                dealer credit limits and overdue receivables
              </Link>
              .
            </Text>
          </section>

          <section className="mb-12">
            <Text variant="heading-1" as="h2" className="mb-4 text-xl text-foreground md:text-2xl">
              Built for different kinds of distribution
            </Text>
            <Text variant="body-base" as="p" className="prose-justify mb-6 text-muted leading-relaxed">
              The same Company OS covers general distribution, cosmetics and FMCG with batch and expiry, and auto and
              spare parts trading. The industry pages walk through the workflow differences.
            </Text>
            <ul className="grid gap-4 sm:grid-cols-1">
              <li className="rounded-2xl border border-border bg-card p-5">
                <Link href="/industries/distribution" className={LINK}>
                  Distribution industry workflows
                </Link>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Depot stock, dealer credit, dispatch and GST on one operating record for general distribution.
                </p>
              </li>
              <li className="rounded-2xl border border-border bg-card p-5">
                <Link href="/industries/cosmetics-fmcg" className={LINK}>
                  Cosmetics and FMCG distribution
                </Link>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Batch, expiry, schemes and claims for cosmetics and FMCG teams that also distribute.
                </p>
              </li>
              <li className="rounded-2xl border border-border bg-card p-5">
                <Link href="/industries/spare-parts-trading" className={LINK}>
                  Auto and spare parts trading
                </Link>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Part numbers, substitutions and dealer orders for auto and spare parts traders.
                </p>
              </li>
            </ul>
          </section>

          <section className="mb-4 space-y-6" aria-labelledby="faq-heading">
            <Text variant="heading-1" as="h2" id="faq-heading" className="text-xl text-foreground">
              Frequently asked questions
            </Text>
            <FaqAccordion items={ERP_DISTRIBUTORS_FAQS} idPrefix="seo-erp-software-distributors-india" />
          </section>

          <PillarCtaBand
            heading="Bring one real order to a 20-minute founder-led walkthrough."
            body="Start a 14-day trial on the plan you choose, or book a founder-led demo with one live order from your distribution business. Plans are listed without a price on this page."
          />
        </article>
      </div>
    </main>
  );
}
