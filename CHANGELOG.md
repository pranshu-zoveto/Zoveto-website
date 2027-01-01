# Changelog

All notable changes to `zoveto-website` are documented in this file.

This format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), adapted for daily team syncs.

## How we use this (team workflow)

- Update this file whenever you ship meaningful changes (UX, infra, tracking, SEO, dependencies, or notable fixes).
- Add items under `Unreleased` while work is in progress.
- Keep entries outcome-first (what changed + why), not just file names.
- When deploying, move `Unreleased` entries into a dated release section.
- For daily standups, read only: `Unreleased` + latest release section.

## Entry style guide

- Use categories in this order:
  - `Added`
  - `Changed`
  - `Fixed`
  - `Performance`
  - `Security`
  - `Infra`
  - `Docs`
  - `Removed`
- Keep each bullet to one line where possible.
- Prefix with scope when useful: `contact:`, `homepage:`, `tracking:`, `sentry:`.
- Mention rollout or follow-up when relevant: `Requires Vercel env update`, `Redeploy needed`.

---

## [Unreleased]

### Added
- hub: add `/hub`, one page for every QR code, with campaign tracking, enquiry form, company vCard, and QR downloads in `/dashboard/hub`. See `docs/hub/README.md`.
- seo: publish six high-intent blog guides on multi-godown reconciliation, partial dispatch, dealer credit, GSTR-1 reconciliation, Tally/BUSY/Marg migration, and GRN/QC/batch traceability.
- seo: add `/order-to-cash-software-india` as the commercial order-to-cash hub, linked to the educational guide at `/blog/order-to-cash-software-for-msme-distributors`.
- templates: add `/templates` with direct free downloads of the books vs godown, dealer outstanding, and dispatch vs GST Excel workbooks.

### Changed
- seo: upgrade `/erp-software-distributors-india` to a standalone Company Operating System pillar page for MSME distributors.
- homepage: remove the GSAP pinned system-module animation; keep the heading and a static module grid.
- copy: align public free-trial wording and Razorpay trial start to 14 days.
- templates: rewrite workbook footers and the stock sheet title to standalone Company Operating System positioning.
- blog: move `/blog/order-to-cash-software-beside-tally` to `/blog/order-to-cash-software-for-msme-distributors` with a permanent redirect.
- blog: add contextual `/templates` links in posts about stock, reorder, dispatch and credit follow-up.

### Fixed
- seo: align SoftwareApplication and pricing Offer JSON-LD with visible Operations Suite ₹14,999 monthly pricing; drop legacy Starter/Growth names and the MONTH/P1Y billing contradiction.

---

## [2026-11-25] - Zovi, Vision early access, Cosmetics & FMCG, title fix

### Added
- `/whatsapp` WhatsApp Command Centre + Growth Manager page (SEO landing layout, FAQPage + Breadcrumb JSON-LD, sitemap, llms.txt). Copy follows the 2026-11-23 feature gap brief honesty rules (Meta/WhatsApp Business setup stated; no invented figures).
- `/industries/cosmetics-fmcg` industry page (formula master, samples/NPD, stability, artwork maker-checker, packaging BOM, shortage→PR). Flows into sitemap, /product, /pricing, /directory automatically.
- homepage: `HomeOwnersAndIndustries` band ("Owners run mornings on WhatsApp" + links to all six industry pages). Homepage previously linked to one industry only.
- command-center: "Same attention queue, on web and WhatsApp" section with evidence-backed recommendation copy and a link to `/whatsapp`.
- faq: WhatsApp Command Centre / Growth Manager and Cosmetics & FMCG categories (6 entries).
- tests: `lib/website-gap-p0.test.ts` (new pages, honesty guards, title template, internal links).

### Changed
- pricing: Intelligence module bullets now name WhatsApp Command Centre, Growth Manager, leak alerts, evidence-backed recommendations, exception queues (prices unchanged).
- nav: "WhatsApp" link added (desktop + mobile). footer: Command Center, WhatsApp for owners, Manufacturing, Cosmetics & FMCG links.
- ai-business-automation-india: deep link and "where is automation visible" answer point to `/whatsapp`.
- command-center: title rewritten for search ("Command Center for owners: web and WhatsApp | Zoveto").
- llms.txt: last-updated date and new canonical pages.

- `/vision` Zoveto Vision page (camera AI for machines, bays, zones, movement), labelled **early access / pilot**, with a privacy section (DPDP Act, notice to staff, retention) for people tracking; footer + llms.txt + sitemap.

### Changed (naming)
- brand: "WhatsApp Command Centre" is marketed as **Zovi** ("your AI business buddy on WhatsApp"), and Growth Manager as Zovi's **Daily Hustle List**, across /whatsapp, homepage, Command Center, pricing, FAQ. Copy keeps the rule that AI explains and figures come from posted records. URL stays `/whatsapp`.

### Fixed
- seo: root title template `"%s | Zoveto"` doubled the brand on most pages (live: "Command Center | Zoveto | Zoveto"). Template is now `"%s"`; the seven legal/contact/implementation titles that lacked the brand now carry it.

---

## [2026-09-15] - Product gap pages and module coverage

### Added
- `/command-center` owner attention-queue page, plus sitemap and llms.txt listings.
- Public module pages and nav for Helpdesk, POS, and Import.
- Industry page for stone, marble, and tiles trading.
- Changelog process and release template for daily team alignment.
- `FaqAccordion` for major FAQ blocks (compare hub and detail, SEO landings, industries, case study, reorder calculator).
- Homepage `ZeroClientTrustSection` plus `components/trust/ClientProofSlots` for operator-focused trust narrative.
- India SEO landing routes and tools: AI business automation, CRM, ERP distributors, GST billing, HR and payroll, Tally alternative; migration guides (Excel, Tally, Zoho); implementation and reorder-point calculator pages.
- `components/tracking/MarketingPageView` for lightweight page-view instrumentation where needed.
- `scripts/shims/prisma-instrumentation-stub.cjs` so webpack does not pull Prisma instrumentation when Sentry is configured.

### Changed
- Product page shows posted-event workflow examples (reorder, stalled PO, delayed dispatch).
- Pricing comparison adds expandable detail for dispatch workflows and workflow automation.
- Homepage system section uses the page background instead of a separate grey band.
- Demo landing header adds a desktop WhatsApp link.
- Contact flow copy removes duplicate "Book demo" messaging while keeping a clear conversion path.
- Marketing copy pass: replace em dashes with commas or hyphens where appropriate; tighten meta descriptions to satisfy length tests.
- Long-form marketing sections use `.prose-justify` (left-aligned on small screens, justified from `md` up) on FAQs, compare, SEO landings, industries, and trust blocks.
- Implementation page evaluation links styled as accessible buttons (hover, focus ring, arrow, touch-friendly height).
- Navbar, wordmark, sticky demo CTA, and related layout components refactored for lighter motion and clearer hierarchy.
- `next.config.mjs`: alias `@prisma/instrumentation` to the stub; suppress known non-actionable webpack warnings.
- `sentry.server.config.ts`: leaner dev tracing and no Prisma integration on the marketing site.

### Fixed
- tracking: first-load GA4 events queue on `dataLayer` so `page_view` is not dropped before `gtag` mounts.
- Sales phone `tel:` href includes the `tel:` prefix so the number actually dials.
- Homepage load stability: removed invalid Server Component dynamic setting that caused runtime 500 during dev.
- Problem section SVG animation initializes `strokeDashoffset` safely to avoid browser animation errors.
- Desktop dashboard scroll logic guards state updates during teardown to prevent unmounted-update warnings.

### Performance
- Deferred or conditional third-party loaders (analytics, clarity, PostHog) and hero/dashboard code paths aligned with launch-readiness checks.

### Docs
- `README` and `docs/README` note the Prisma instrumentation shim and Sentry verification workflow.
- `docs/software-directory-profile-checklist.md` for directory and profile consistency.
- Environment and monitoring guidance expanded in `.env.example` / `.env.local.example` (Sentry + health monitor workflow).
- `.impeccable.md` captures design intent for the trust section (mixed buying committee, operator-practical tone).

---

## Release template

Copy this block when cutting a new release:

```md
## [YYYY-MM-DD] - Release title

### Added
- ...

### Changed
- ...

### Fixed
- ...

### Performance
- ...

### Security
- ...

### Infra
- ...

### Docs
- ...

### Removed
- ...
```

