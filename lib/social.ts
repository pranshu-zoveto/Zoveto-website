/**
 * Canonical public social URLs - single source for footer, JSON-LD, and copy.
 */
export const LINKEDIN_COMPANY_URL = "https://www.linkedin.com/company/zoveto-os/";

/** sameAs / schema.org (no trailing slash is conventional). */
export const LINKEDIN_COMPANY_URL_ENTITY = LINKEDIN_COMPANY_URL.replace(/\/$/, "");

export const INSTAGRAM_URL = "https://www.instagram.com/zoveto.os/";

/**
 * Official X / Twitter profile. @ZOVETOofficial is the live handle.
 * Do not use x.com/zoveto or twitter.com/zoveto: those are unrelated accounts.
 */
export const TWITTER_URL = "https://x.com/ZOVETOofficial";
export const TWITTER_HANDLE = "@ZOVETOofficial";

export const YOUTUBE_URL = "https://www.youtube.com/@Zoveto";

/** Live PASS listings and official profiles for Organization sameAs (24 Dec 2026). */
export const VERIFIED_SAME_AS: readonly string[] = [
  LINKEDIN_COMPANY_URL_ENTITY,
  INSTAGRAM_URL,
  TWITTER_URL,
  YOUTUBE_URL,
  "https://www.g2.com/products/zoveto/reviews",
  "https://www.capterra.com/p/10154715/ZOVETO-OS/",
  "https://www.softwareadvice.com/product/657060-ZOVETO-OS/",
  "https://www.getapp.com/all-software/a/zoveto-os/",
  "https://crozdesk.com/software/zoveto",
  "https://sourceforge.net/software/product/Zoveto/",
  "https://www.saashub.com/zoveto",
  "https://www.saasworthy.com/product/zoveto",
  "https://yourstory.com/companies/zoveto",
  "https://tracxn.com/d/companies/zoveto/__uo_jWsnqvT4oJpMJ3r1x8VYVg3Q_qW_IqzxxYRc0EXY",
  "https://dev.to/zoveto",
  "https://startupbuffer.com/startup/zoveto",
];

export const VERIFIED_PROFILES: readonly { label: string; href: string }[] = [
  { label: "LinkedIn", href: LINKEDIN_COMPANY_URL_ENTITY },
  { label: "Instagram", href: INSTAGRAM_URL },
  { label: "X", href: TWITTER_URL },
  { label: "YouTube", href: YOUTUBE_URL },
  { label: "G2", href: "https://www.g2.com/products/zoveto/reviews" },
  { label: "Capterra", href: "https://www.capterra.com/p/10154715/ZOVETO-OS/" },
  { label: "Software Advice", href: "https://www.softwareadvice.com/product/657060-ZOVETO-OS/" },
  { label: "GetApp", href: "https://www.getapp.com/all-software/a/zoveto-os/" },
  { label: "Crozdesk", href: "https://crozdesk.com/software/zoveto" },
  { label: "SourceForge", href: "https://sourceforge.net/software/product/Zoveto/" },
  { label: "SaaSHub", href: "https://www.saashub.com/zoveto" },
  { label: "SaaSWorthy", href: "https://www.saasworthy.com/product/zoveto" },
  { label: "YourStory", href: "https://yourstory.com/companies/zoveto" },
  {
    label: "Tracxn",
    href: "https://tracxn.com/d/companies/zoveto/__uo_jWsnqvT4oJpMJ3r1x8VYVg3Q_qW_IqzxxYRc0EXY",
  },
  { label: "Dev.to", href: "https://dev.to/zoveto" },
  { label: "Startup Buffer", href: "https://startupbuffer.com/startup/zoveto" },
];
