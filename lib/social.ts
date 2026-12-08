/**
 * Canonical public social URLs - single source for footer, JSON-LD, and copy.
 */
export const LINKEDIN_COMPANY_URL = "https://www.linkedin.com/company/zoveto-os/";

/** sameAs / schema.org (no trailing slash is conventional). */
export const LINKEDIN_COMPANY_URL_ENTITY = LINKEDIN_COMPANY_URL.replace(/\/$/, "");

export const INSTAGRAM_URL = "https://www.instagram.com/zoveto.os/";

/**
 * Official X / Twitter profile. Deliberately unset: twitter.com/zoveto is an empty 2016
 * profile that is not ours. When the founder confirms a handle, set it here and it flows to
 * the footer, Organization sameAs, llms.txt and twitter:site in one change.
 */
export const TWITTER_URL: string | null = null;
export const TWITTER_HANDLE: string | null = null;

/** Verified public profiles (also linked in site footer). */
export const VERIFIED_SAME_AS: readonly string[] = [
  LINKEDIN_COMPANY_URL_ENTITY,
  INSTAGRAM_URL,
  ...(TWITTER_URL ? [TWITTER_URL] : []),
];
