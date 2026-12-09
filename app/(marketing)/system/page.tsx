import type { Metadata } from "next";
import { SystemScrollStory } from "@/components/system/SystemScrollStory";
import { canonicalUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "How the Zoveto Operating System Works",
  description:
    "How Zoveto connects sales, inventory, warehouse, finance and HR on one posted operating record, so every team works from the same numbers.",
  alternates: { canonical: canonicalUrl("/system") },
  keywords: [
    "system overview",
    "what is zoveto",
    "ERP software",
    "GST ERP",
    "CRM software",
    "pipeline management",
    "AI business automation",
    "AI ERP",
    "AI CRM",
  ],
};

export default function SystemPage() {
  return <SystemScrollStory />;
}
