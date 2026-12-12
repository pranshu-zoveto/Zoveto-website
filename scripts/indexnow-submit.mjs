#!/usr/bin/env node
/**
 * Submit URLs to IndexNow (Bing, Yandex, Seznam, Naver) after a deploy.
 *   node scripts/indexnow-submit.mjs              -> every URL in https://zoveto.com/sitemap.xml
 *   node scripts/indexnow-submit.mjs /pricing /x  -> only those paths
 * Run it only after the key file (lib/indexnow.ts INDEXNOW_KEY) is live on the production site.
 */
import fs from "node:fs";
import path from "node:path";

const src = fs.readFileSync(path.join(process.cwd(), "lib/indexnow.ts"), "utf8");
const key = src.match(/INDEXNOW_KEY = "([a-f0-9]{32})"/)?.[1];
if (!key) throw new Error("INDEXNOW_KEY not found in lib/indexnow.ts");

const site = "https://zoveto.com";
const args = process.argv.slice(2);
let urls;
if (args.length) {
  urls = args.map((a) => (a.startsWith("http") ? a : `${site}${a.startsWith("/") ? a : `/${a}`}`));
} else {
  const xml = await (await fetch(`${site}/sitemap.xml`)).text();
  urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
}
urls = [...new Set(urls)].filter((u) => u.startsWith(`${site}/`) || u === site);

const keyCheck = await fetch(`${site}/${key}.txt`);
if (!keyCheck.ok || (await keyCheck.text()).trim() !== key) {
  throw new Error(`Key file ${site}/${key}.txt is not live yet; deploy first.`);
}

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: "zoveto.com", key, keyLocation: `${site}/${key}.txt`, urlList: urls }),
});
console.log(`IndexNow: submitted ${urls.length} URLs -> HTTP ${res.status} ${res.statusText}`);
if (res.status >= 400) process.exit(1);
