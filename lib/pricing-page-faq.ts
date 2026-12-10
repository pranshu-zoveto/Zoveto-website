/** FAQ copy for the dedicated /pricing page (accordion + optional schema). */

export type PricingPageFaqItem = {
  question: string;
  answer: string;
};

export const PRICING_PAGE_FAQ: PricingPageFaqItem[] = [
  {
    question: "Can I buy just one module?",
    answer:
      "Yes. Every module — WMS, CRM, ERP, HRMS, and Intelligence — is independently purchasable. Pay only for what your team actually uses. If you need warehouse, inventory and sales together, the Operations Suite costs less than buying those three separately.",
  },
  {
    question: "What's the difference between Operations Suite and Business OS?",
    answer:
      "Operations Suite bundles WMS, ERP, and CRM — the three modules most operations-led businesses need from day one. Business OS is everything in Zoveto: every module including HR & payroll and Intelligence, full Zovi on WhatsApp, and unlimited users, at ₹45,000 a month (launch price, list ₹50,000) or ₹4,50,000 a year.",
  },
  {
    question: "Is there separate pricing for FMCG and cosmetics manufacturers?",
    answer:
      "Yes. FMCG and cosmetics manufacturers get one plan with everything included: formulas, samples and stability, artwork approval, packaging BOM, production, dispatch, GST invoicing, every other module, full Zovi and unlimited users. It is ₹45,000 a month (launch price, list ₹50,000) or ₹4,50,000 a year, excluding GST.",
  },
  {
    question: "How does yearly billing work?",
    answer:
      "Business OS and the FMCG & Cosmetics plan can be paid yearly at ₹4,50,000, which is ten months' price for twelve months, so you save ₹90,000 against paying monthly. Single modules and the Operations Suite are billed monthly.",
  },
  {
    question: "Can I add more users or modules later?",
    answer:
      "Yes. You can add more users or upgrade to a larger bundle at any point. Most teams start with one or two modules, see results, and expand from there. Upgrades keep your data and workflows on the same stack — no re-platforming required.",
  },
  {
    question: "Are prices inclusive of GST?",
    answer:
      "Listed prices are exclusive of GST. GST (18%) is applied on invoices in line with local regulations (SAC code 998314). Annual plans include a pro-rated refund if cancelled within 30 days. Data export is available for 30 days after cancellation.",
  },
  {
    question: "Is implementation charged separately?",
    answer:
      "Yes. Implementation is scoped transparently after discovery. We confirm onboarding, migration, training, integrations, and rollout effort before you commit, so setup cost is never hidden.",
  },
];
