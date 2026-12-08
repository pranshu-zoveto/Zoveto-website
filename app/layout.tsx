import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ZOVETO_ORGANIZATION_DESCRIPTION, ZOVETO_SITE_DEFAULT_TITLE } from "@/lib/brand-entity";
import { BRAND_LOGO_ICON } from "@/lib/branding";
import { OG_IMAGE_ALT, OG_IMAGE_PATH } from "@/lib/og-image";
import { TWITTER_HANDLE } from "@/lib/social";
import { siteUrl } from "@/lib/site";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  preload: true,
  weight: ["400", "500", "600", "700"],
  adjustFontFallback: true,
  fallback: ["-apple-system", "BlinkMacSystemFont", "Roboto", "sans-serif"],
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono-geist",
  display: "swap",
  preload: false,
  weight: ["400", "500", "600", "700"],
  adjustFontFallback: true,
  fallback: ["ui-monospace", "SFMono-Regular", "Menlo", "Consolas", "monospace"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#F5F5F7",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  icons: {
    icon: [{ url: BRAND_LOGO_ICON, type: "image/svg+xml" }],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: [BRAND_LOGO_ICON],
  },
  title: {
    default: ZOVETO_SITE_DEFAULT_TITLE,
    // Page titles carry their own brand suffix; a "%s | Zoveto" template doubled it ("… | Zoveto | Zoveto").
    template: "%s",
  },
  description: ZOVETO_ORGANIZATION_DESCRIPTION,
  keywords: [
    "company operating system",
    "integrated ERP CRM",
    "inventory management software",
    "warehouse management system",
    "AI operations platform",
    "business operating system",
    "ERP for manufacturers",
    "distribution ERP",
    "AI automation SMB",
    "unified ERP WMS CRM",
    "operations software",
  ],
  authors: [{ name: "Zoveto Technologies" }],
  creator: "Zoveto Technologies",
  publisher: "Zoveto Technologies",
  openGraph: {
    type: "website",
    locale: "en_IN",
    // "./" resolves to the current route, so pages without their own openGraph get a self og:url.
    url: "./",
    siteName: "Zoveto",
    // title/description intentionally omitted: Next fills them from each page's own title/description.
    images: [
      {
        url: OG_IMAGE_PATH,
        width: 1200,
        height: 630,
        alt: OG_IMAGE_ALT,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: [{ url: OG_IMAGE_PATH, width: 1200, height: 630, alt: OG_IMAGE_ALT }],
    ...(TWITTER_HANDLE ? { creator: TWITTER_HANDLE, site: TWITTER_HANDLE } : {}),
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  alternates: {
    // Self-canonical by default; pages that set their own canonical override this.
    canonical: "./",
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
  },
  category: "technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" className="scroll-smooth" suppressHydrationWarning>
      <head>
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}
        suppressHydrationWarning
      >
        {children}
        <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
