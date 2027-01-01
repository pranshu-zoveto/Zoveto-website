# Hub release notes

## Deploy

1. Review and merge `feat/hub` into `main`. Vercel builds and deploys `main` as usual.
2. No migration and no new environment variable. Campaigns use the existing `SystemSetting` table.
3. After deploy, open `https://zoveto.com/hub?ref=office&via=qr` on a phone, send one test enquiry, and check it in Leads CRM and the inbox.
4. Print nothing before step 3 passes.

## Roll back

Revert the merge commit and push, or promote the previous deployment in Vercel. Leads and campaigns stay in the database. If codes are already printed, keep `/hub` alive: add a temporary redirect from `/hub` to `/contact` in `next.config.mjs`.

## Changes outside the hub

| File | Change |
|---|---|
| `app/layout.tsx`, `components/layout/RazorpayCheckoutScript.tsx` | Razorpay loads on every page except /hub |
| `app/api/leads/route.ts` | Hands hub enquiries to the hub handler. Other leads unchanged |
| `lib/api.ts` | A form uses the campaign in its own address when none is stored |
| `components/forms/DemoBookingForm.tsx`, `lib/tracking.ts` | Sends demo_booking_completed for hub visitors |
| `components/tracking/AnalyticsRouteTracker.tsx` | No identified page view on /hub without consent |
| `components/legal/CookieConsentBar.tsx` | The banner was see-through; now solid white |
| `app/dashboard/(dashboard)/layout.tsx` | Menu entry |
| `lib/seo-sitemap.ts` | /hub added |
| `package.json` | `qrcode` dependency, `hub:qr` script, hub tests |

## Needs a founder decision

- [ ] Titles. `/team` says Pranshu is "Founder" and Gourvansh "Co-founder". The brief says CEO and CTO. The hub shows what `/team` shows; change `lib/team.ts` for both.
- [ ] Trial length. The live site says 14 days; the LinkedIn page said 15. The hub follows the site.
- [ ] Stop visitor tracking before consent on the rest of the site. Every other page stores a visitor ID and logs page views in the internal database before the cookie choice, and after "Essential only".
- [ ] Approve the two films and five screens for public use. They show the new design from the demo company.
- [ ] Update the rest of the website. The homepage and product pages still show the old product design, and so does `public/videos/product-demo.mp4`, which the hub no longer uses.
- [ ] `security@zoveto.com`, listed elsewhere on the site, was reported bouncing in December. The hub does not show it.

## Content still missing

Nothing below is shown or linked on the hub.

| Missing | Needed |
|---|---|
| Company profile (PDF) | 2 to 4 pages, approved for outside use. The hub links /company-facts for now |
| Product brochure | PDF under 5 MB |
| FMCG and cosmetics brochure | PDF |
| Manufacturing brochure | PDF |
| Distribution and trading brochure | PDF |
| Public product documentation | A page or PDF |
| Clean screens: stock, raw materials, HR and payroll, Zovi | From the demo company, in the new design. Its stock and material items are named "(Test)"; rename them first |
| Hindi text | A reviewed translation |
| Founder contact cards | Approved public phone and email for each |

## Still to test by hand

- [ ] iPhone: Save contact opens the contact sheet; name, phone, email, address and logo are right
- [ ] Android: the same file imports
- [ ] iPhone Safari, iPad Safari, Firefox, Edge
- [ ] WhatsApp and Instagram in-app browsers: links, Save contact, video
- [ ] Printed proof of every QR size, scanned by an iPhone and an Android phone in the real light
- [ ] Staff email and product CRM receive a hub enquiry (no credentials were used in testing)
- [ ] GA4 shows hub events after accepting cookies
