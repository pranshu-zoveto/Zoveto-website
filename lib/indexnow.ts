/**
 * IndexNow: instant URL submission to Bing (and engines that share IndexNow: Yandex, Seznam, Naver).
 * Bing's index also feeds Copilot and ChatGPT search, so fast Bing discovery helps AI citations.
 * The key file is served from /public/<key>.txt; Bing verifies ownership by fetching it.
 */
export const INDEXNOW_KEY = "167c27e4e31e4d8bf951fa5acadfbb3b";
export const INDEXNOW_KEY_LOCATION = `https://zoveto.com/${INDEXNOW_KEY}.txt`;
export const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";
export const INDEXNOW_HOST = "zoveto.com";

/** IndexNow accepts up to 10,000 URLs per call; only same-host https URLs are valid. */
export function buildIndexNowPayload(urls: readonly string[]) {
  const urlList = [...new Set(urls)].filter((u) => {
    try {
      const parsed = new URL(u);
      return parsed.protocol === "https:" && parsed.hostname === INDEXNOW_HOST;
    } catch {
      return false;
    }
  });
  return {
    host: INDEXNOW_HOST,
    key: INDEXNOW_KEY,
    keyLocation: INDEXNOW_KEY_LOCATION,
    urlList: urlList.slice(0, 10000),
  };
}
