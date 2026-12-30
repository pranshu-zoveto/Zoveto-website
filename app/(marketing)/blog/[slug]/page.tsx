// /app/(marketing)/blog/[slug]/page.tsx

import type { Metadata } from "next";
import type { ComponentType } from "react";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Clock, Calendar, Tag } from "lucide-react";
import { BreadcrumbSchema } from "@/components/seo/BreadcrumbSchema";
import { ArticleSchema } from "@/components/seo/ArticleSchema";
import { FAQPageSchema, type FaqSchemaInput } from "@/components/seo/FAQPageSchema";
import {
  getBlogPost,
  getAllBlogSlugs,
  formatBlogDate,
  getBlogCoverAspectClass,
  BLOG_POSTS,
} from "@/lib/blog-posts";
import { canonicalUrl } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { BlogCard } from "@/components/blog/BlogCard";
import { resolveSlugParams } from "@/lib/resolve-slug-params";
import WhatIsCompanyOperatingSystem from "@/app/(marketing)/blog/_posts/what-is-company-operating-system";
import TallyVsZovetoCloudErpIndia from "@/app/(marketing)/blog/_posts/tally-vs-zoveto-cloud-erp-india";
import ZohoOneVsZovetoArchitecture from "@/app/(marketing)/blog/_posts/zoho-one-vs-zoveto-architecture";
import GstErpSoftwareIndia2026 from "@/app/(marketing)/blog/_posts/gst-erp-software-india-2026";
import CostOfDisconnectedSoftwareIndiaSmb from "@/app/(marketing)/blog/_posts/cost-of-disconnected-software-india-smb";
import CosmeticsFmcgManufacturingSoftware2026 from "@/app/(marketing)/blog/_posts/cosmetics-fmcg-manufacturing-software-2026";
import CosmeticFormulationManagement from "@/app/(marketing)/blog/_posts/cosmetic-formulation-management";
import FmcgErpSoftware2027 from "@/app/(marketing)/blog/_posts/fmcg-erp-software-2027";
import ProductionPlanningAndControlGuide from "@/app/(marketing)/blog/_posts/production-planning-and-control-guide";
import RunBusinessFromWhatsapp from "@/app/(marketing)/blog/_posts/run-business-from-whatsapp";
import SparePartsInventoryManagement from "@/app/(marketing)/blog/_posts/spare-parts-inventory-management";
import CosmeticBatchRecordsWhatToCapture from "@/app/(marketing)/blog/_posts/cosmetic-batch-records-what-to-capture";
import ErpImplementationChecklist from "@/app/(marketing)/blog/_posts/erp-implementation-checklist";
import FmcgDistributionSoftwareSchemesBeatsClaims from "@/app/(marketing)/blog/_posts/fmcg-distribution-software-schemes-beats-claims";
import HowToChooseErpSoftwareChecklist from "@/app/(marketing)/blog/_posts/how-to-choose-erp-software-checklist";
import ErpForMsmeDistributorsIndia from "@/app/(marketing)/blog/_posts/erp-for-msme-distributors-india";
import OrderToCashSoftwareForMsmeDistributors from "@/app/(marketing)/blog/_posts/order-to-cash-software-for-msme-distributors";
import ErpImplementation90DayPlan from "@/app/(marketing)/blog/_posts/erp-implementation-90-day-plan";
import InventorySoftwareSmallBusinessBuyersGuide from "@/app/(marketing)/blog/_posts/inventory-software-small-business-buyers-guide";
import MultiGodownInventoryReconciliationIndia from "@/app/(marketing)/blog/_posts/multi-godown-inventory-reconciliation-india";
import PartialDispatchBackorderManagementDistributorsIndia from "@/app/(marketing)/blog/_posts/partial-dispatch-backorder-management-distributors-india";
import DealerCreditLimitOverdueReceivablesControlIndia from "@/app/(marketing)/blog/_posts/dealer-credit-limit-overdue-receivables-control-india";
import Gstr1EInvoiceEWayBillReconciliationDistributorsIndia from "@/app/(marketing)/blog/_posts/gstr-1-e-invoice-e-way-bill-reconciliation-distributors-india";
import BusyMargTallyToUnifiedCompanyOsMigrationIndia from "@/app/(marketing)/blog/_posts/busy-marg-tally-to-unified-company-os-migration-india";
import GrnQcHoldBatchTraceabilityIndianManufacturers from "@/app/(marketing)/blog/_posts/grn-qc-hold-batch-traceability-indian-manufacturers";
import WhatsappOrderManagementDistributors from "@/app/(marketing)/blog/_posts/whatsapp-order-management-distributors";
import StockManagementOnHandReservedAvailable from "@/app/(marketing)/blog/_posts/stock-management-on-hand-reserved-available";
import GstBillingOrderDispatchInvoiceRecord from "@/app/(marketing)/blog/_posts/gst-billing-order-dispatch-invoice-record";
import DistributorSoftwareIndiaBuyersChecklist from "@/app/(marketing)/blog/_posts/distributor-software-india-buyers-checklist";
import MonthEndCleanRecordsForYourCa from "@/app/(marketing)/blog/_posts/month-end-clean-records-for-your-ca";
import prisma from "@/lib/db";
import { marked } from "marked";
import { cmsPostSeo, faqsFromCmsHtml } from "@/lib/blog-seo";
import { RelatedGuides } from "@/components/seo/RelatedGuides";
import { guidesForArticle } from "@/lib/seo-internal-links";
import { EARLY_ACCESS_CTA_HREF } from "@/lib/marketing-cta";

/** Maps slug → the corresponding content component. Add every new post here. */
const POST_CONTENT_MAP: Record<string, ComponentType> = {
  "whatsapp-order-management-distributors": WhatsappOrderManagementDistributors,
  "stock-management-on-hand-reserved-available": StockManagementOnHandReservedAvailable,
  "gst-billing-order-dispatch-invoice-record": GstBillingOrderDispatchInvoiceRecord,
  "distributor-software-india-buyers-checklist": DistributorSoftwareIndiaBuyersChecklist,
  "month-end-clean-records-for-your-ca": MonthEndCleanRecordsForYourCa,
  "multi-godown-inventory-reconciliation-india": MultiGodownInventoryReconciliationIndia,
  "partial-dispatch-backorder-management-distributors-india": PartialDispatchBackorderManagementDistributorsIndia,
  "dealer-credit-limit-overdue-receivables-control-india": DealerCreditLimitOverdueReceivablesControlIndia,
  "gstr-1-e-invoice-e-way-bill-reconciliation-distributors-india": Gstr1EInvoiceEWayBillReconciliationDistributorsIndia,
  "busy-marg-tally-to-unified-company-os-migration-india": BusyMargTallyToUnifiedCompanyOsMigrationIndia,
  "grn-qc-hold-batch-traceability-indian-manufacturers": GrnQcHoldBatchTraceabilityIndianManufacturers,
  "how-to-choose-erp-software-checklist": HowToChooseErpSoftwareChecklist,
  "order-to-cash-software-for-msme-distributors": OrderToCashSoftwareForMsmeDistributors,
  "erp-for-msme-distributors-india": ErpForMsmeDistributorsIndia,
  "fmcg-distribution-software-schemes-beats-claims": FmcgDistributionSoftwareSchemesBeatsClaims,
  "erp-implementation-checklist": ErpImplementationChecklist,
  "cosmetic-batch-records-what-to-capture": CosmeticBatchRecordsWhatToCapture,
  "spare-parts-inventory-management": SparePartsInventoryManagement,
  "cosmetic-formulation-management": CosmeticFormulationManagement,
  "fmcg-erp-software-2027": FmcgErpSoftware2027,
  "production-planning-and-control-guide": ProductionPlanningAndControlGuide,
  "run-business-from-whatsapp": RunBusinessFromWhatsapp,
  "erp-implementation-90-day-plan": ErpImplementation90DayPlan,
  "inventory-software-small-business-buyers-guide": InventorySoftwareSmallBusinessBuyersGuide,
  "cosmetics-fmcg-manufacturing-software-2026": CosmeticsFmcgManufacturingSoftware2026,
  "cost-of-disconnected-software-india-smb": CostOfDisconnectedSoftwareIndiaSmb,
  "gst-erp-software-india-2026": GstErpSoftwareIndia2026,
  "what-is-company-operating-system": WhatIsCompanyOperatingSystem,
  "tally-vs-zoveto-cloud-erp-india": TallyVsZovetoCloudErpIndia,
  "zoho-one-vs-zoveto-architecture": ZohoOneVsZovetoArchitecture,
};

const POST_FAQS: Record<string, readonly FaqSchemaInput[]> = {
  "whatsapp-order-management-distributors": [
    {
      "question": "Do my customers have to stop ordering on WhatsApp?",
      "answer": "No. Customers can keep sending orders the way they do now. What changes is where the order goes after it arrives."
    },
    {
      "question": "Can we do this with a shared spreadsheet?",
      "answer": "Yes, for a small number of orders. A shared sheet with customer, items, quantity, confirmation and status is a good first step. It gets harder when several people update it, or when stock and invoices live somewhere else."
    },
    {
      "question": "What should we check in a demo?",
      "answer": "Ask to see one order from confirmation to dispatch to invoice, and ask where reserved stock is shown. If those steps are retyped between screens, the gaps will remain."
    }
  ],
  "stock-management-on-hand-reserved-available": [
    {
      "question": "Is available stock the same as free stock?",
      "answer": "Yes, in most businesses the terms mean the same thing: on hand minus what is already reserved for confirmed orders."
    },
    {
      "question": "Should stock in transit count as available?",
      "answer": "Usually it is shown separately. It may arrive in time for a future order, but it is not on the shelf today."
    },
    {
      "question": "How often should we count stock?",
      "answer": "Often enough to catch drift early. Many distributors count fast-moving items more often than slow ones, and reconcile the count with the books each time."
    }
  ],
  "gst-billing-order-dispatch-invoice-record": [
    {
      "question": "Is a billing app enough for a distributor?",
      "answer": "If you raise a few invoices a day from a counter, it may be. If invoices depend on what the godown actually picked, on customer credit or on returns, the errors usually come from gaps between tools."
    },
    {
      "question": "Does connected billing remove the need for a CA?",
      "answer": "No. It gives your CA cleaner records through the month, so month-end is less about matching files."
    },
    {
      "question": "What should I ask in a demo?",
      "answer": "Ask to follow one order from confirmation to dispatch, GST invoice, e-way bill where applicable, and payment receipt. Ask where a change to the order is recorded."
    }
  ],
  "multi-godown-inventory-reconciliation-india": [
    {
      question: "Why do books and godown stock disagree in a multi-godown business?",
      answer:
        "The usual causes are late GRNs, transfers posted in only one location, sales promised from a combined total, short picks settled at the gate, returns without a credit note, and damage or samples issued without an adjustment. The count is often closer to the truth than the books.",
    },
    {
      question: "How should a distributor reconcile physical stock across godowns?",
      answer:
        "Count by location and bin, separate saleable, QC hold, damaged and already picked stock, compare each count to the posted book quantity for that location, and give every variance a reason before posting an adjustment.",
    },
    {
      question: "What should multi-godown inventory software in India record?",
      answer:
        "Stock by location, in-transit quantity on transfers, reservation at the godown that will pick, GRN against the purchase order, QC hold, short-pick quantities before invoicing, and cycle-count variances with a reason.",
    },
    {
      question: "Can Excel still be used for the first reconciliation?",
      answer:
        "Yes. A location-wise sheet is a sound first check. It stops working as the daily record when several people move stock, transfers are frequent, and sales needs free-to-promise quantities during the day.",
    },
    {
      question: "How do we try Zoveto on our own godowns?",
      answer:
        "Book a founder-led walkthrough of about 20 minutes and bring one SKU, two locations and a recent mismatch. Qualified teams get a 14-day free trial on the plan they choose.",
    },
  ],
  "partial-dispatch-backorder-management-distributors-india": [
    {
      question: "What is partial dispatch in distribution?",
      answer:
        "Partial dispatch is shipping part of a confirmed sales order because full stock is not available, or because the dealer asked for a split delivery. The unshipped quantity stays pending on the same order.",
    },
    {
      question: "What is a backorder for an Indian distributor?",
      answer:
        "A backorder is the accepted quantity you still owe after a partial shipment. It should stay on the original sales order until it is filled, cancelled or substituted with the dealer's agreement.",
    },
    {
      question: "Should the GST invoice follow the order or the dispatch?",
      answer:
        "The invoice should follow what shipped on that dispatch. Billing the original order quantity when the godown sent less creates a stock mismatch and a tax document that does not match the goods.",
    },
    {
      question: "How do we track pending sales orders without Excel or WhatsApp?",
      answer:
        "Keep ordered, dispatched and pending quantities on the sales order, update status at each shipment, allocate incoming stock to waiting lines, and review aged backorders on a weekly list owned by sales and the warehouse.",
    },
    {
      question: "How do we try this on our own orders?",
      answer:
        "Book a founder-led walkthrough of about 20 minutes and bring one order you could only fill in part. Qualified teams get a 14-day free trial on the plan they choose.",
    },
  ],
  "dealer-credit-limit-overdue-receivables-control-india": [
    {
      question: "What is a dealer credit limit?",
      answer:
        "A dealer credit limit is the maximum open exposure you will carry for that customer, usually combined with credit days. It should be checked before a new order is released, including outstanding and open orders already promised.",
    },
    {
      question: "What is AR ageing for a distributor?",
      answer:
        "AR ageing splits unpaid invoices by how late they are, for example not yet due, 1 to 14 days, 16 to 30 days, 31 to 60 days, and over 60 days. Each bucket should drive a follow-up or a hold.",
    },
    {
      question: "When should a dealer be put on credit hold?",
      answer:
        "Put a dealer on hold when a new order would exceed the rupee limit, when invoices are past agreed credit days, or when a promise to pay was missed. The warehouse should see the hold before picking.",
    },
    {
      question: "Who should be allowed to release a credit hold?",
      answer:
        "In most MSME distribution teams the owner or finance releases a hold, not the salesperson who booked the order. The release should record the person, the reason and the date.",
    },
    {
      question: "How do we try Zoveto on our dealer outstanding?",
      answer:
        "Book a founder-led walkthrough of about 20 minutes and bring one overdue dealer and one dealer near the credit limit. Qualified teams get a 14-day free trial on the plan they choose.",
    },
  ],
  "gstr-1-e-invoice-e-way-bill-reconciliation-distributors-india": [
    {
      question: "What is GSTR-1 invoice mismatch for a distributor?",
      answer:
        "It is a difference between the outward supplies you will report and the invoices, credit notes, dispatches or e-invoice records behind them. Common causes are billing a quantity that did not ship, missing credit notes, and IRNs generated from a retyped copy.",
    },
    {
      question: "Should the GST invoice be raised from the order or from dispatch?",
      answer:
        "From dispatch. The invoice, and the e-invoice and e-way bill where they apply, should carry the quantity that actually left. The sales order can stay open for any pending balance.",
    },
    {
      question: "Does Zoveto file GSTR-1 on the GST portal?",
      answer:
        "No. Zoveto prepares filing-ready GSTR-1 and GSTR-3B packs from posted invoices, purchases and credit notes. You or your CA file on the portal.",
    },
    {
      question: "When are e-invoice and e-way bill generated?",
      answer:
        "Where a GSP is configured, they are generated from the GST invoice that followed posted dispatch. Whether those documents apply to a given supply depends on current GST rules for your business.",
    },
    {
      question: "How do we try this on our own dispatches?",
      answer:
        "Book a founder-led walkthrough of about 20 minutes and bring one dispatch day with the invoices and e-way bills. Qualified teams get a 14-day free trial on the plan they choose.",
    },
  ],
  "busy-marg-tally-to-unified-company-os-migration-india": [
    {
      question: "Can we move from BUSY, Marg or Tally to one Company Operating System?",
      answer:
        "Yes. The cutover questions are the same: clean masters, opening stock by location, opening balances and open bills, GST settings, and one date after which new work is entered only in the new system.",
    },
    {
      question: "What happens to the old Tally, BUSY or Marg company?",
      answer:
        "After cutover, past years can stay in the old package as a read-only historical archive for audit and reference. New orders, stock movements, invoices and books are posted in Zoveto. A one-way XML export can open the books for your CA.",
    },
    {
      question: "Do we still need Excel and WhatsApp after the move?",
      answer:
        "WhatsApp can remain a channel for questions. Stock, pending orders, credit and outstanding should live on the posted record, so chat is not the system of record.",
    },
    {
      question: "Will our CA be able to work with Zoveto?",
      answer:
        "Zoveto keeps double-entry books and prepares GSTR-1 and GSTR-3B packs from posted transactions. Your CA files on the GST portal. Data can be exported, including a one-way XML export of the books.",
    },
    {
      question: "How do we start the migration conversation?",
      answer:
        "Book a founder-led walkthrough of about 20 minutes with your current package, godown list and one real order. Qualified teams get a 14-day free trial on the plan they choose.",
    },
  ],
  "grn-qc-hold-batch-traceability-indian-manufacturers": [
    {
      question: "What is a GRN in manufacturing?",
      answer:
        "A goods receipt note records what actually arrived against a purchase order: item, quantity, batch or lot, date and receiver. It is the start of both inventory and traceability.",
    },
    {
      question: "What does QC hold mean?",
      answer:
        "QC hold means the received lot is on site but cannot be issued to production, transferred as free stock, or treated as available until QC clears it or records a documented concession.",
    },
    {
      question: "What is batch or lot traceability?",
      answer:
        "It is the ability to go backward from a finished batch to the raw material lots and GRNs behind it, and forward from a raw material lot to every batch and customer dispatch that used it.",
    },
    {
      question: "When should lot numbers be assigned?",
      answer:
        "At GRN, using the supplier lot where one exists, or an internal lot if it does not. The same identifier should be used at QC, material issue, production and dispatch.",
    },
    {
      question: "How do we try this on our own plant records?",
      answer:
        "Book a founder-led walkthrough of about 20 minutes and bring one inspected raw material and one finished batch. Qualified teams get a 14-day free trial on the plan they choose.",
    },
  ],
  "how-to-choose-erp-software-checklist": [
    {
      question: "How do I choose ERP software for a small business in India?",
      answer:
        "Write down your 5 core workflows first, then send every vendor the same demo script using your own order and item. Score each vendor on stock reservation, invoicing from dispatch, your industry's needs, roles and audit trail, data migration, support and data export.",
    },
    {
      question: "How many ERP vendors should we compare?",
      answer:
        "Three is usually enough. More than that and the demos blur together. Shortlist on your workflows, then run the same scripted demo with each.",
    },
    {
      question: "Should we replace Tally when we buy an ERP?",
      answer:
        "If the business has outgrown voucher-only accounting, plan to move operations and the books onto one system. Past years can stay in Tally as a read-only archive. Decide this before the demos so you judge each system against the right job.",
    },
    {
      question: "What is a scripted ERP demo?",
      answer:
        "A demo where you send the vendor one real order, one real item and one real problem from your business, and ask them to run it end to end while you watch. It shows what the system does for you rather than its best screens.",
    },
    {
      question: "What are the red flags when choosing an ERP?",
      answer:
        "Demos that never use your data, core workflows answered with customisation and no date, stock shown as a single number, no named owner for data migration, and vague answers about exporting your data.",
    },
  ],
  "order-to-cash-software-for-msme-distributors": [
    {
      question: "What are the steps in the order to cash process?",
      answer:
        "Quotation, sales order, credit check, stock allocation, picking, dispatch, GST invoice, delivery confirmation, receivable, collection and reconciliation.",
    },
    {
      question: "Who owns each step in a distribution business?",
      answer:
        "Sales or the order desk usually owns capture and the credit conversation. The warehouse owns allocation, picking and dispatch documents. Accounts owns the GST invoice, receivable and reconciliation. Collection is shared by sales and finance.",
    },
    {
      question: "What documents are needed for dispatch?",
      answer:
        "The pick record, dispatched quantities, GST invoice, e-Way bill where it applies, LR or transporter reference, and proof of delivery against the same order.",
    },
    {
      question: "How do we track overdue dealers?",
      answer:
        "Keep open invoices on a customer list with due dates, overdue days and ageing buckets, then assign the next follow-up. A personal WhatsApp thread is not a receivables list.",
    },
    {
      question: "How is this guide different from the software page?",
      answer:
        "This guide explains the process and gives a checklist. The software page shows how Zoveto runs each step as order to cash software for distributors.",
    },
  ],
  "erp-for-msme-distributors-india": [
    {
      question: "Is Zoveto an ERP for MSME distributors in India?",
      answer:
        "Yes. Zoveto is a Company Operating System for Indian manufacturers, distributors and traders. For distributors it connects sales orders, stock reservation, warehouse picking and dispatch, GST invoicing and receivables on one posted record.",
    },
    {
      question: "What happens to Tally if we move to Zoveto?",
      answer:
        "Zoveto is a standalone Company Operating System, including the books. Many distributors currently keep accounts in Tally. After cutover, past years can stay in Tally as a read-only archive, and a one-way XML export can open the books for your CA. Discuss your current Tally setup on the walkthrough so the fit is clear before rollout.",
    },
    {
      question: "Does Zoveto handle stock across multiple godowns?",
      answer:
        "Yes. Zoveto keeps multi-site inventory with stock by location, and a sales order reserves stock at the right location. Your godown and branch structure is mapped during onboarding.",
    },
    {
      question: "Does Zoveto generate e-invoices and e-way bills?",
      answer:
        "Yes, where a GSP is configured. GST invoices, e-invoices and e-way bills are generated from the goods that actually shipped. Zoveto prepares the documents; it does not file returns on the GST portal for you.",
    },
    {
      question: "How do we try Zoveto?",
      answer:
        "Zoveto is generally available. Book a founder-led walkthrough of about 20 minutes. Qualified teams get a 14-day free trial on the plan they choose.",
    },
  ],
  "fmcg-distribution-software-schemes-beats-claims": [
    {
      question: "What is a beat in FMCG distribution?",
      answer:
        "A fixed route of outlets that a salesperson visits on a set day of the week to take orders and collect payments.",
    },
    {
      question: "What is a scheme claim?",
      answer:
        "When a brand runs a scheme, such as a discount or free goods, the distributor gives it to outlets and then claims the cost back from the brand, with proof of the qualifying sales.",
    },
    {
      question: "Do I need a separate DMS for FMCG distribution?",
      answer:
        "Not if your ERP covers beats, orders, stock by depot, schemes on invoice lines and collections. A separate DMS makes sense when the brand requires its own system.",
    },
  ],
  "erp-implementation-checklist": [
    {
      question: "What should an ERP implementation checklist include?",
      answer:
        "The scope and owner, master data clean-up, system set-up (roles, numbering, tax, approvals), a rehearsal with real transactions, the cut-over steps, and a review routine for the first 30 days.",
    },
    {
      question: "What is the cut-over date in ERP implementation?",
      answer:
        "The date from which all new transactions are entered only in the new system. Opening stock and balances are taken as of that date.",
    },
    {
      question: "Should we run the old and new system in parallel?",
      answer:
        "For a day or a few days, as a rehearsal, yes. For weeks or months, no: it doubles the work and nobody trusts either set of numbers.",
    },
  ],
  "cosmetic-batch-records-what-to-capture": [
    {
      question: "What is a batch manufacturing record in cosmetics?",
      answer:
        "The record of how one batch was made: the formula version, materials and lots used, process steps, checks, QC result and packing details, all against one batch number.",
    },
    {
      question: "Can batch records be kept electronically?",
      answer:
        "Under the Cosmetics Rules as amended in July 2025, records may be kept in paper or electronic form. Confirm what your licensing authority expects.",
    },
    {
      question: "What is batch traceability?",
      answer:
        "Being able to go from a batch number on a pack back to every raw material lot and step behind it, and forward to every customer who received it.",
    },
  ],
  "spare-parts-inventory-management": [
    {
      question: "What is a part supersession?",
      answer:
        "When a manufacturer replaces one part number with another, the old number is superseded. Recording the link lets you find and sell the replacement.",
    },
    {
      question: "How many bins do I need?",
      answer: "One per item at minimum. Fast movers may need a pick bin and a reserve bin.",
    },
    {
      question: "Do I need barcodes on every part?",
      answer:
        "Most branded parts already carry a barcode or part number label. Print your own only for parts without one.",
    },
  ],
  "run-business-from-whatsapp": [
    {
      question: "Is it safe to run business tasks on WhatsApp?",
      answer:
        "Questions and confirmed approvals are, when numbers come from your system, access is tied to verified people and roles, and every action leaves a record.",
    },
    {
      question: "Can an AI assistant on WhatsApp make mistakes with numbers?",
      answer:
        "It can if the AI generates the figures. Choose a tool where figures come from your books and the AI only interprets the request.",
    },
    {
      question: "Do my staff need the app?",
      answer:
        "Not for receiving tasks on Zoveto; they see them in Zoveto Tasks. Owners and managers use WhatsApp to ask and approve.",
    },
  ],
  "production-planning-and-control-guide": [
    {
      question: "What is the difference between PPC and PPIC?",
      answer:
        "PPC covers planning and controlling production. PPIC adds inventory control explicitly, which matters when material shortages are the main reason plans fail.",
    },
    {
      question: "What are the objectives of production planning and control?",
      answer:
        "Delivering on the promised date, using materials and capacity well, keeping stock low without stopping lines, and knowing the real cost of each batch.",
    },
    {
      question: "Can a small plant run PPC in Excel?",
      answer:
        "For a few products, yes. It breaks when several orders share materials, because the sheet cannot see what another order has already reserved.",
    },
  ],
  "fmcg-erp-software-2027": [
    {
      question: "What is FMCG ERP software?",
      answer:
        "An ERP built around fast-moving goods: batches and expiry, multi-location stock, credit control, high-volume dispatch and, for manufacturers, production planning.",
    },
    {
      question: "Do FMCG distributors need a separate distributor management system?",
      answer:
        "A DMS focuses on secondary sales and field teams. If you also need stock, purchase, dispatch and accounts on one record, an ERP covers more of the chain. Many businesses need both views from the same data.",
    },
    {
      question: "Can one ERP handle both manufacturing and distribution?",
      answer:
        "Yes, if it covers production planning and multi-depot stock on the same record. Ask the vendor to show both flows in one demo.",
    },
  ],
  "erp-implementation-90-day-plan": [
    {
      question: "How long does ERP implementation take for a small business?",
      answer:
        "It depends on the number of workflows, locations and the state of your data. Planning one loop in about 90 days is a sensible frame; adding loops one at a time keeps risk low.",
    },
    {
      question: "Should we run the old and new systems in parallel?",
      answer:
        "Yes, for a short pilot of a few weeks on a small team. Long parallel runs double the work and delay the switch.",
    },
    {
      question: "What data should we migrate first?",
      answer: "Only the masters and opening balances the first loop needs, cleaned before import.",
    },
  ],
  "inventory-software-small-business-buyers-guide": [
    {
      question: "What is the best inventory software for a small business?",
      answer:
        "The one that fits your number of locations, your goods (batches, expiry, serial numbers) and how closely stock must connect to invoicing.",
    },
    {
      question: "Do I need barcodes?",
      answer: "Not on day one. They help most once you have more than a few hundred items or several people picking.",
    },
    {
      question: "What if our stock currently lives next to Tally?",
      answer:
        "Many small businesses currently keep books in Tally and stock in a separate sheet. Ask whether the system you buy becomes the operating record for stock and invoices, or only another place to retype them. If you plan to move off Tally, read the migration guide.",
    },
  ],
  "cosmetic-formulation-management": [
    {
      question: "What is cosmetic formulation software?",
      answer:
        "Software that stores formulas as structured records (ingredients, quantities, units, costs and versions) instead of separate spreadsheets, so production and costing use the approved version.",
    },
    {
      question: "Why does density matter in cosmetic costing?",
      answer:
        "Many liquids are bought by volume but formulas are written by weight. Density converts one to the other; without it, quantities and costs are wrong.",
    },
    {
      question: "Should every formula change create a new version?",
      answer:
        "Yes. Even small changes can affect stability and labelling, so each change should be approved and traceable.",
    },
  ],
  "cosmetics-fmcg-manufacturing-software-2026": [
    {
      question: "What does Zoveto's FMCG & Cosmetics module actually include today?",
      answer:
        "A formula builder with an INCI ingredient database, sample management, live BOM costing, a CoA vault, stability testing, a packaging catalog, and multi-brand order management, built and working, not on a roadmap.",
    },
    {
      question: "How does Zoveto handle batch traceability for audits?",
      answer:
        "Every formula is versioned, and a batch's Certificate of Analysis stays attached to that specific production run, so tracing raw material to finished batch does not mean digging through a shared drive.",
    },
    {
      question: "Can Zoveto keep multiple client brands separate for a contract manufacturer?",
      answer:
        "Client Brands, Direct Orders, and an In-House Products catalog keep each brand's formulas, orders, and production separated at the data layer, not a filter in the interface.",
    },
    {
      question: "How is batch cost actually calculated?",
      answer:
        "BOM costing recalculates from actual ingredient unit cost every time a formula is priced, so a quote reflects this week's raw material and packaging cost, not a number from three months ago.",
    },
    {
      question: "What happens after a sample is approved?",
      answer:
        "An approved sample converts directly into a sized BOM and a production run in one action, no re-keying the formula into a separate production system.",
    },
    {
      question: "Who is this built for?",
      answer:
        "Contract and private-label cosmetics manufacturers running multiple client brands at once, and cosmetic brand owners who need cost, formula, and order visibility even when a third party manufactures for them.",
    },
  ],
  "cost-of-disconnected-software-india-smb": [
    {
      question: "How do I calculate the real cost of disconnected software for my business?",
      answer:
        "Start with two numbers: (1) how many person-hours per week does your team spend re-entering data between systems? Multiply by your loaded cost per hour. (2) How often do stockouts or credit violations result in lost sales or bad debt per year? The sum of these two numbers is typically your minimum annual cost of disconnected tools.",
    },
    {
      question: "Is it possible to connect Tally to a CRM without switching ERPs?",
      answer:
        "Yes. There are integration tools (Tally API connectors, middleware like Zapier or Make) that can sync Tally with a CRM or WMS. However, integration-based syncs have reliability issues, sync delays, and maintenance overhead. For a business processing 200+ transactions per month, native integration in one system is more reliable and cheaper to maintain.",
    },
    {
      question: "How long does it take to see ROI after implementing a unified ERP?",
      answer:
        "Most businesses see operational improvement within 60 to 90 days of go-live, primarily in reconciliation time reduction and credit control improvement. Stockout reduction and sales improvement typically take 3 to 6 months as demand patterns emerge from clean data.",
    },
    {
      question: "What if my team resists switching systems?",
      answer:
        "Resistance to change is the single biggest reason ERP implementations fail. The key is a phased approach: migrate one department at a time, keep the old system running in parallel for 4 to 6 weeks, and involve team leads in configuration decisions. This is not a software problem. It's a change management problem that needs a plan.",
    },
  ],
  "gst-erp-software-india-2026": [
    {
      question: "Is e-invoicing mandatory for businesses with turnover below ₹5 crore?",
      answer:
        "As of 2024, e-invoicing is mandatory for businesses with annual turnover above ₹5 crore. Businesses below this threshold are not required to generate IRNs, though they may opt in voluntarily.",
    },
    {
      question: "What happens if I issue an invoice without an IRN?",
      answer:
        "An invoice without an IRN is legally invalid for B2B supplies where e-invoicing is applicable. Your buyer cannot claim ITC on such invoices, which damages your relationship with customers and may expose you to penalties.",
    },
    {
      question: "Can I use Excel to file GSTR-1?",
      answer:
        "Yes, you can use GSTN's offline utility to prepare and file GSTR-1. However, businesses with more than 50 to 100 invoices per month will find this process extremely time-consuming and error-prone. An ERP that auto-populates GSTR-1 from live transaction data eliminates this manual step entirely.",
    },
    {
      question: "What is GSTR-2B and how is it different from GSTR-2A?",
      answer:
        "GSTR-2A is a dynamic statement that updates as vendors file their returns. GSTR-2B is a static auto-drafted credit statement generated on the 14th of each month based on filings up to the 13th. ITC eligibility is now determined primarily by GSTR-2B, not GSTR-2A.",
    },
    {
      question: "Does Zoveto support the QRMP scheme?",
      answer:
        "Yes. Zoveto supports the QRMP (Quarterly Return Monthly Payment) scheme for eligible taxpayers, with monthly PMT-06 challan generation and quarterly GSTR-1 filing.",
    },
  ],
  "zoho-one-vs-zoveto-architecture": [
    {
      question: "Can I migrate from Zoho One to Zoveto?",
      answer:
        "Yes. Zoveto supports migration from Zoho CRM, Zoho Books, and Zoho Inventory. Customer records, vendor records, inventory masters, and transaction history can be migrated with standard data export tools.",
    },
    {
      question: "Does Zoveto have a CRM as strong as Zoho CRM?",
      answer:
        "Zoveto's CRM is purpose-built for B2B distribution and dealer networks, with native integration to inventory, finance, and dispatch. Zoho CRM is more feature-rich for sales automation in isolation, but requires integrations to connect to inventory and finance.",
    },
    {
      question: "Is Zoho better for GST compliance than Zoveto?",
      answer:
        "Both platforms fully support GST compliance (GSTR-1, GSTR-3B, e-invoicing, and e-way bills). The difference is that in Zoveto, GST calculations happen natively at the point of transaction rather than flowing through a sync from inventory to Books.",
    },
    {
      question: "What industries does Zoveto specifically support?",
      answer:
        "Zoveto is purpose-built for distributors, manufacturers (discrete and process), spare parts dealers, and B2B wholesalers. It includes Regional features like multi-warehouse GST tracking, dealer credit management, and machine-compatibility-based spare parts cataloguing.",
    },
  ],
  "tally-vs-zoveto-cloud-erp-india": [
    {
      question: "Can I migrate my Tally data to Zoveto?",
      answer:
        "Yes. Zoveto supports data migration from Tally, including customer ledgers, vendor ledgers, stock masters, and opening balances. How long it takes depends on data volume and cleanliness.",
    },
    {
      question: "Will my CA be able to use Zoveto for GST filing?",
      answer:
        "Zoveto prepares filing-ready GSTR-1 and GSTR-3B packs from posted invoices, and generates e-invoices and e-way bills where a GSP is configured. Your CA files on the GST portal using these, and a one-way XML export can open the books in Tally.",
    },
    {
      question: "Is Zoveto more expensive than Tally?",
      answer:
        "For single-user accounting, Tally is cheaper. For businesses with 10+ users needing CRM, WMS, purchase workflow, and HR, Zoveto's all-in-one pricing is typically more cost-effective than assembling a comparable stack.",
    },
    {
      question: "Does Zoveto work offline?",
      answer:
        "Zoveto is cloud-based and requires internet access. For businesses in areas with unreliable connectivity, Tally may still be the better fit if accounting is the only workload. A split where head office and remote sites keep separate live books is not the recommended setup.",
    },
    {
      question: "How long does it take to switch from Tally to Zoveto?",
      answer:
        "Most SMBs complete the transition in 4 to 8 weeks, including data migration, user training, and parallel-run validation.",
    },
  ],
};

export async function generateStaticParams() {
  const staticSlugs = getAllBlogSlugs();
  try {
    const dbPosts = await prisma.blogPost.findMany({ select: { slug: true } });
    const allSlugs = Array.from(new Set([...staticSlugs, ...dbPosts.map((p) => p.slug)]));
    return allSlugs.map((slug) => ({ slug }));
  } catch (e) {
    return staticSlugs.map((slug) => ({ slug }));
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await resolveSlugParams(params);
  
  const staticPost = getBlogPost(slug);
  let dbPost = null;
  try {
    dbPost = await prisma.blogPost.findUnique({ where: { slug } });
  } catch {
    dbPost = null;
  }
  
  if (!staticPost && !dbPost) return {};
  
  const cmsSeo = dbPost ? cmsPostSeo(dbPost) : null;
  const title = cmsSeo ? cmsSeo.title : staticPost!.title;
  const excerpt = cmsSeo ? cmsSeo.description : staticPost!.excerpt;
  const coverImage = dbPost ? dbPost.coverImage : staticPost!.coverImage;
  const date = dbPost ? dbPost.createdAt.toISOString() : staticPost!.date;

  return {
    title: cmsSeo ? { absolute: `${cmsSeo.title} | Zoveto` } : `${staticPost?.seoTitle || title} | Zoveto Blog`,
    description: excerpt || "",
    alternates: { canonical: canonicalUrl(`/blog/${slug}`) },
    openGraph: {
      type: "article",
      title: title,
      description: excerpt || "",
      url: canonicalUrl(`/blog/${slug}`),
      publishedTime: date,
      images: coverImage ? [coverImage] : [{ url: "/og/zoveto-og-1200x630.png", width: 1200, height: 630, alt: "Zoveto: one operating system for distributors and manufacturers" }],
    },
    twitter: {
      card: "summary_large_image",
      title: title,
      description: excerpt || "",
      images: coverImage ? [coverImage] : [{ url: "/og/zoveto-og-1200x630.png", width: 1200, height: 630, alt: "Zoveto: one operating system for distributors and manufacturers" }],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await resolveSlugParams(params);
  
  const staticPost = getBlogPost(slug);
  let dbPost = null;
  try {
    dbPost = await prisma.blogPost.findUnique({ where: { slug } });
  } catch {
    dbPost = null;
  }

  if (!staticPost && !dbPost) notFound();

  const isStatic = !!staticPost && !dbPost;
  const PostContent = isStatic ? POST_CONTENT_MAP[slug] : null;

  let parsedContent = "";
  let extractedTags: string[] = [];

  if (dbPost) {
    // Extract Target Keywords to populate the "Topics" section
    const keywordsMatch = dbPost.content.match(/^\*\*Target Keywords:\*\*\s*(.*)$/m);
    if (keywordsMatch && keywordsMatch[1]) {
      extractedTags = keywordsMatch[1].split(",").map((k) => k.trim()).filter(Boolean);
    }

    let cleanContent = dbPost.content
      // Remove SEO metadata
      .replace(/^\*\*SEO Title:\*\*.*$/gm, "")
      .replace(/^\*\*Meta Description:\*\*.*$/gm, "")
      .replace(/^\*\*Target Keywords:\*\*.*$/gm, "")
      .replace(/^\*\*URL Slug:\*\*.*$/gm, "")
      // Remove H1 title (since it's already rendered in the page header)
      .replace(/^# .*$/gm, "");

    // Convert markdown to HTML
    let html = await marked.parse(cleanContent);

    // Inject Zoveto's premium blog typography classes into the raw HTML
    
    // 1. Convert the first paragraph into the highlighted "lead" callout box
    html = html.replace(/<p>/, '<p class="blog-lead">');
    
    // 2. Convert standard markdown horizontal rules (<hr>) into the styled dividers
    html = html.replace(/<hr>/g, '<hr class="blog-rule" />');
    
    // 3. Convert markdown tables into styled Zoveto tables
    html = html.replace(/<table>/g, '<div class="blog-table-wrapper"><table class="blog-table">');
    html = html.replace(/<\/table>/g, '</table></div>');

    parsedContent = html;
  }

  const post = dbPost ? {
    title: dbPost.title,
    excerpt: cmsPostSeo(dbPost).description,
    coverImage: dbPost.coverImage,
    content: parsedContent,
    date: dbPost.createdAt.toISOString(),
    author: dbPost.author,
    tags: extractedTags,
    category: "News",
    readingTime: "5 min read",
    subtitle: null,
    coverWidth: 1200,
    coverHeight: 630,
    coverImageAlt: dbPost.title,
  } : staticPost!;

  const related = BLOG_POSTS.filter((p) => p.slug !== slug).slice(0, 3);
  const guides = guidesForArticle(
    post.title,
    [post.excerpt ?? "", post.tags.join(" "), dbPost ? dbPost.content : ""].join(" "),
  );
  const cmsFaqs = dbPost ? faqsFromCmsHtml(parsedContent) : [];

  return (
    <main className="relative bg-background pb-24 pt-24 md:pt-36">
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: post.title, path: `/blog/${slug}` },
        ]}
      />
      <ArticleSchema
        title={post.title}
        description={post.excerpt || ""}
        url={canonicalUrl(`/blog/${slug}`)}
        datePublished={post.date}
        image={post.coverImage || undefined}
      />
      {POST_FAQS[slug] ? (
        <FAQPageSchema url={canonicalUrl(`/blog/${slug}`)} faqs={POST_FAQS[slug]} />
      ) : cmsFaqs.length > 0 ? (
        <FAQPageSchema url={canonicalUrl(`/blog/${slug}`)} faqs={cmsFaqs} />
      ) : null}

      <div className="container mx-auto max-w-content px-4 sm:px-6">
        <div className="mb-10">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-foreground"
          >
            <ArrowLeft size={15} />
            All articles
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_280px]">
          <div className="min-w-0">
            {post.coverImage && (
              <figure
                className={cn(
                  "relative mb-10 w-full overflow-hidden rounded-2xl border border-border bg-white shadow-[0_4px_24px_rgba(15,23,42,0.06)]",
                  getBlogCoverAspectClass(post.coverWidth, post.coverHeight),
                )}
              >
                <Image
                  src={post.coverImage}
                  alt={post.coverImageAlt ?? `Cover image for ${post.title}`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 820px"
                  priority
                  className="object-cover object-center"
                />
              </figure>
            )}

            <header className="mb-10">
              <div className="mb-4 flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center rounded-full bg-blue-dim px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-blue">
                  {post.category}
                </span>
                <span className="flex items-center gap-1.5 text-xs text-muted-2">
                  <Clock size={12} />
                  {post.readingTime}
                </span>
                <time dateTime={post.date} className="flex items-center gap-1.5 text-xs text-muted-2">
                  <Calendar size={12} />
                  {formatBlogDate(post.date)}
                </time>
              </div>
              <h1 className="mb-3 text-3xl font-bold leading-tight tracking-tight text-foreground md:text-4xl">
                {post.title}
              </h1>
              {post.subtitle && <p className="text-lg font-medium text-muted">{post.subtitle}</p>}
            </header>

            <div className="mb-10 h-px bg-border" />

            {/* Dynamic Rendering Block */}
            {isStatic && PostContent ? (
              <PostContent />
            ) : (
              <article 
                className="blog-prose"
                dangerouslySetInnerHTML={{ __html: (post as any).content }} 
              />
            )}

            {post.tags.length > 0 && (
              <div className="mt-10 flex flex-wrap items-center gap-2">
                <Tag size={14} className="text-muted-2" />
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-border bg-surface px-3 py-1 text-xs text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            <RelatedGuides title="Guides for this topic" links={guides} className="mt-12" />

            <div className="mt-10 rounded-2xl border border-border bg-card px-7 py-8 text-center">
              <p className="mb-1 font-mono-geist text-[11px] font-medium uppercase tracking-[0.2em] text-muted-2">
                Ready to see it live?
              </p>
              <h2 className="mb-3 text-xl font-bold tracking-tight text-foreground">Book a Demo for your business.</h2>
              <p className="mb-6 text-sm text-muted">14-day trial. Your industry context. Reviewed before workspace opens.</p>
              <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
                <Link href={EARLY_ACCESS_CTA_HREF}>
                  <Button
                    variant="primary"
                    size="sm"
                    className="gap-2 rounded-xl border border-blue/80 px-5 shadow-[0_8px_24px_rgba(0,113,227,0.26)]"
                  >
                    Book a Demo <ArrowRight size={14} className="shrink-0" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>

          <aside className="hidden lg:block">
            <div className="sticky top-28 space-y-8">
              <div className="rounded-2xl border border-border bg-card p-5">
                <p className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-muted-2">Published by</p>
                <p className="font-semibold text-foreground">{(post as any).author || "Zoveto"}</p>
                <p className="mt-0.5 text-sm text-muted">Company Operating System for SMBs</p>
                <div className="mt-4 h-px bg-border" />
                <div className="mt-4 space-y-2 text-sm text-muted">
                  <p className="flex items-center gap-2">
                    <Calendar size={13} className="shrink-0 text-muted-2" />
                    {formatBlogDate(post.date)}
                  </p>
                  <p className="flex items-center gap-2">
                    <Clock size={13} className="shrink-0 text-muted-2" />
                    {post.readingTime}
                  </p>
                </div>
              </div>

              {post.tags.length > 0 && (
                <div className="rounded-2xl border border-border bg-card p-5">
                  <p className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-muted-2">Topics</p>
                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-border bg-surface px-3 py-1 text-xs text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}

            </div>
          </aside>
        </div>

        {related.length > 0 && (
          <section className="mt-20 md:mt-28">
            <div className="mb-8 flex items-center justify-between">
              <h2 className="text-xl font-bold tracking-tight text-foreground">More articles</h2>
              <Link href="/blog" className="inline-flex items-center gap-1.5 text-sm font-medium text-blue hover:underline">
                View all <ArrowRight size={14} />
              </Link>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <BlogCard key={p.slug} post={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
