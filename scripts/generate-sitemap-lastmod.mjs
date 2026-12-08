#!/usr/bin/env node
/**
 * Writes lib/generated/sitemap-lastmod.json: route -> last git commit date of the files that render it.
 * Run after committing content changes:  npm run sitemap:lastmod  (then commit the JSON).
 * Vercel clones shallowly, so this is generated locally and committed rather than computed at build time.
 */
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const marketing = join(root, "app", "(marketing)");

function gitDate(...paths) {
  try {
    const out = execFileSync("git", ["log", "-1", "--format=%cI", "--", ...paths], { cwd: root, encoding: "utf8" }).trim();
    return out ? new Date(out).toISOString() : null;
  } catch {
    return null;
  }
}

const routes = {};
function walk(dir, route) {
  if (existsSync(join(dir, "page.tsx")) && !route.includes("[")) {
    const d = gitDate(join(dir, "page.tsx"), ...["Client.tsx"].map((s) => join(dir, s)));
    const all = readdirSync(dir).filter((f) => f.endsWith(".tsx") || f.endsWith(".ts")).map((f) => join(dir, f));
    const date = gitDate(...all) ?? d;
    if (date) routes[route || "/"] = date;
  }
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (!statSync(p).isDirectory() || name.startsWith("_") || name.startsWith("(")) continue;
    walk(p, `${route}/${name}`);
  }
}
walk(marketing, "");

// Data-driven route groups: date of the registry that renders them.
const groups = {
  "/modules/*": gitDate("lib/modules.ts", "app/(marketing)/modules"),
  "/industries/*": gitDate("lib/industries.ts", "lib/phase1-spare-parts-industry.ts", "app/(marketing)/industries"),
  "/compare/*": gitDate("lib/compare-pages.ts", "app/(marketing)/compare"),
  "/operational-proof/*": gitDate("lib/operational-proof.ts", "components/operational-proof"),
  "/": gitDate("app/(marketing)/page.tsx", "components/sections/home"),
};
for (const [k, v] of Object.entries(groups)) if (v) routes[k] = v;

const sorted = Object.fromEntries(Object.entries(routes).sort(([a], [b]) => a.localeCompare(b)));
writeFileSync(join(root, "lib", "generated", "sitemap-lastmod.json"), `${JSON.stringify(sorted, null, 2)}\n`);
console.log(`Wrote ${Object.keys(sorted).length} lastmod entries`);
