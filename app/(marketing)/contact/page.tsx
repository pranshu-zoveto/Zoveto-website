import { Metadata } from "next";
import { BreadcrumbSchema } from "@/components/seo/BreadcrumbSchema";
import { canonicalUrl } from "@/lib/site";
import ContactClient from "./ContactClient";

export const metadata: Metadata = {
  title: "Contact & Book a Demo | Zoveto",
  description:
    "Book a free founder-led demo (about 20 minutes) for your distribution or manufacturing business. Call +91 92173 80146 or WhatsApp us.",
  alternates: { canonical: canonicalUrl("/contact") },
  openGraph: {
    title: "Contact Zoveto | Book a demo",
    description: "Book a free live walkthrough of Zoveto for your business.",
    url: canonicalUrl("/contact"),
    images: [{ url: "/og/zoveto-og-1200x630.png", width: 1200, height: 630, alt: "Zoveto: one operating system for distributors and manufacturers" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Zoveto | Book a demo",
    description: "Book a free live walkthrough of Zoveto for your business.",
    images: [{ url: "/og/zoveto-og-1200x630.png", width: 1200, height: 630, alt: "Zoveto: one operating system for distributors and manufacturers" }],
  },
};

export default function ContactPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ]}
      />
      <ContactClient />
    </>
  );
}
