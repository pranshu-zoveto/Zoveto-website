import { siteUrl } from "@/lib/site";
import { type FAQCategory } from "@/components/ui/faq-sections";
import { LandingFAQReveal } from "@/components/sections/LandingFAQReveal";

const FAQ_CATEGORIES: FAQCategory[] = [
  {
    id: "zoveto",
    label: "Zoveto",
    items: [
      {
        question: "What is Zoveto?",
        answer:
          "Zoveto is an operating system for Indian distributors, traders and manufacturers. Inventory, warehouse, sales and CRM, purchase, GST billing, finance and HR run on one operating record, so a sales order, the stock it reserves, the dispatch and the invoice are the same data, not copies in different tools.",
      },
      {
        question: "Who is Zoveto built for?",
        answer:
          "Growing SMEs that have outgrown Tally, Excel and WhatsApp: distributors and stockists, spare parts traders, warehousing teams, and manufacturers including cosmetics and FMCG. It fits best when several people touch each order and stock sits in more than one place.",
      },
      {
        question: "Does Zoveto replace Tally?",
        answer:
          "Zoveto runs your operations and keeps double-entry books: P&L, balance sheet and cash flow from the ledger, GSTR-1/3B packs and bank reconciliation. A one-way XML export lets your CA open the books in Tally. It is not a like-for-like copy of Tally for voucher-only accounting; many teams keep past years in Tally as an archive and run operations in Zoveto.",
      },
      {
        question: "Does it handle GST, e-invoices and e-way bills?",
        answer:
          "Yes. GST invoices come from what actually shipped, and e-invoices and e-way bills are generated from them where a GSP is configured. Credit notes link to returns, and GSTR-1 and GSTR-3B packs are prepared from the posted records for you or your CA to file on the GST portal.",
      },
      {
        question: "How do we get started, and what does it cost?",
        answer:
          "Book a founder-led walkthrough (about 20 minutes). Qualified teams get a 15-day free trial on the plan they choose and go live one workflow at a time. Pricing is monthly: single modules from ₹5,999, Operations Suite at ₹14,999, and Business OS at ₹45,000 with every module, full Zovi and unlimited users (excluding GST).",
      },
      {
        question: "Is our business data secure?",
        answer:
          "Zoveto uses role-based access, audit trails, TLS encryption and tenant-isolated data, and you can export your data. Details are on the security page.",
      },
    ],
  },
];

export function LandingFAQSection() {
  const base = siteUrl();
  const allFaqItems = FAQ_CATEGORIES.flatMap((category) => category.items);
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${base}/#faq`,
    mainEntity: allFaqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative scroll-mt-24 bg-transparent py-section-mobile md:py-16"
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <div className="container mx-auto max-w-content px-4 sm:px-6">
        <h2 id="faq-heading" className="sr-only">
          Questions buyers ask first
        </h2>
        <LandingFAQReveal
          categories={FAQ_CATEGORIES}
          eyebrow="FAQ"
          title="Questions buyers ask first"
          description="Straight answers before you book a walkthrough."
          defaultOpenIndex={-1}
        />
      </div>
    </section>
  );
}

export default LandingFAQSection;
