/**
 * Meta Pixel (dataset) ID for zoveto.com: "ZOVETO" dataset 3987084111434862, owned by the
 * verified "zoveto.os" business portfolio. Override with `NEXT_PUBLIC_META_PIXEL_ID`.
 *
 * Loaded only after marketing consent via `ConditionalMetaPixelLoader`.
 * Do not paste Meta's base snippet into `app/layout.tsx` or GTM as well, or events double-count.
 */
export const DEFAULT_META_PIXEL_ID = "3987084111434862";

export function getMetaPixelId(): string {
  const fromEnv = process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim();
  return fromEnv || DEFAULT_META_PIXEL_ID;
}
