import type { Metadata, Viewport } from "next";
import { HubPage } from "@/components/hub/HubPage";
import { BreadcrumbSchema } from "@/components/seo/BreadcrumbSchema";
import { HUB_PATH } from "@/lib/hub/campaigns";
import { HUB_META } from "@/lib/hub/content";
import { OG_IMAGE_ALT, OG_IMAGE_PATH } from "@/lib/og-image";
import { canonicalUrl } from "@/lib/site";
import "./hub.css";

/** Static on purpose: campaigns are read in the browser, so one cached page serves every QR code. */
export const dynamic = "force-static";

/** The phone's browser bar takes the page colour. */
export const viewport: Viewport = { themeColor: "#eaefee" };

const url = canonicalUrl(HUB_PATH);
const images = [{ url: OG_IMAGE_PATH, width: 1200, height: 630, alt: OG_IMAGE_ALT }];

export const metadata: Metadata = {
  title: HUB_META.title,
  description: HUB_META.description,
  // Every ?ref= and ?industry= address points search engines back here.
  alternates: { canonical: url },
  openGraph: { type: "website", title: HUB_META.title, description: HUB_META.description, url, images },
  twitter: { card: "summary_large_image", title: HUB_META.title, description: HUB_META.description, images },
};

export default function Hub() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Business hub", path: HUB_PATH },
        ]}
      />
      <HubPage />
    </>
  );
}
