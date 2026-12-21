import type { Metadata } from "next";
import { SystemScrollStory } from "@/components/system/SystemScrollStory";
import { SystemOrderWalkthrough } from "@/components/system/SystemOrderWalkthrough";
import { BreadcrumbSchema } from "@/components/seo/BreadcrumbSchema";
import { FAQPageSchema } from "@/components/seo/FAQPageSchema";
import { SYSTEM_FAQS } from "@/lib/system-page";
import { canonicalUrl } from "@/lib/site";

const PATH = "/system";

export const metadata: Metadata = {
  title: "How an Integrated ERP Works, Order to Cash | Zoveto",
  description:
    "Follow one order through Zoveto: enquiry, quote, stock, purchase, dispatch, GST invoice, ledger and collection. What each team sees, and what it doesn't do.",
  alternates: { canonical: canonicalUrl(PATH) },
};

export default function SystemPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "How it works", path: PATH },
        ]}
      />
      <FAQPageSchema faqs={SYSTEM_FAQS} url={canonicalUrl(PATH)} />
      <SystemScrollStory>
        <SystemOrderWalkthrough />
      </SystemScrollStory>
    </>
  );
}
