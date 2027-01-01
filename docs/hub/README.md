# Zoveto Hub (/hub)

One page for every QR code: cards, stalls, brochures, slides. Static, served from cache, updated by deploying content.

## Change something

| To change | Edit |
|---|---|
| Copy, links, what you get, trades, films, social | `lib/hub/content.ts` |
| Price | `lib/pricing-modules.ts`, read through `lib/hub/price.ts` |
| Colours | `app/(landing)/hub/hub.css`, top of the file. They apply to /hub only |
| Phone, WhatsApp number | `lib/whatsapp-float.ts` |
| Email | `lib/lead-intake-mail.ts` |
| Address, legal name | `lib/legal-entity.ts` |
| Founder names, roles, photos, LinkedIn | `lib/team.ts` |
| Campaigns and QR codes | Dashboard, `/dashboard/hub`. No deploy needed |
| Films | `motion/hub/` (raea source), then copy the export to `public/hub/film/` |

Run `npm test` after an edit. `lib/hub.test.ts` fails on a dead link, a missing file, a wrong file size or trial wording that differs from the site.

To add a language: add it to `HUB_LOCALES` with its direction, give each text in `content.ts` a reviewed translation, and add a picker. No picker is shown today because only English is complete.

## Campaign links

`/hub?ref=CODE` marks the campaign. `&via=qr` is added only to generated QR codes, so only those visits count as scans. `&industry=fmcg` marks that trade and fills it in on the form. Keys: fmcg, cosmetics, manufacturing, distribution, trading, automotive, spare-parts, warehousing, tiles, marble.

A code is 2 to 40 lowercase letters, digits and single hyphens. Anything else is ignored. The code is stored as `utm_source=hub`, `utm_medium=qr|link|direct`, `utm_campaign=CODE`, and travels in the address to `/contact` and `/signup`. There are no redirects built from parameters.

Print files without the dashboard: `npm run hub:qr -- ./qr-output` or `npm run hub:qr -- ./qr-output delhi-expo-2027`.

## Enquiries

The form posts to `/api/leads`. Hub enquiries go through `lib/hub/receive-lead.ts` to the same three places as other leads: leads table, staff email, product CRM. The visitor sees "received" only when at least one accepted it. The same person asking about the same thing within 24 hours updates one lead. A hidden field stops simple bots, and the existing limit of 20 posts per 15 minutes per address applies.

## Analytics events

| Event | When | `label` |
|---|---|---|
| hub_view | Page opened | |
| demo_booking_click | Any demo button | top, bar, industry_… |
| demo_booking_completed | Demo form accepted after arriving from the hub | |
| whatsapp_click, phone_click, email_click | Contact links | where |
| vcard_download | Save contact | where |
| product_explore | Screen tab, module or Zovi link | screen or path |
| industry_selected | Industry opened by the visitor | industry |
| video_play | Product video starts | video |
| brochure_download, resource_open | Resource links | path |
| pricing_click, trial_click, website_click, directions_click, social_click | As named | where |
| lead_submitted | Server confirmed the enquiry | enquiry type |
| hub_shared | Shared or copied | native, copy |

Consent: accepted sends the normal GA4, Meta and internal events. Not answered yet sends one internal count with no visitor ID and nothing stored on the device. Declined sends nothing. In GA4, mark `lead_submitted` and `demo_booking_completed` as key events once they appear.

## Films

`motion/hub/become-one.tsx` and `motion/hub/real-screens.tsx`, rendered with raea 0.3.1 (`raea render become-one.tsx out/become-one.mp4`). Web versions are H.264, CRF 25 to 27, no audio. `real-screens.tsx` becomes `public/hub/film/inside-zoveto.mp4`. When a picture or film changes, give the file a new name, or phones and the image cache may keep showing the old one. Sources: `motion/hub/assets/SOURCES.md`. The website does not load raea.
