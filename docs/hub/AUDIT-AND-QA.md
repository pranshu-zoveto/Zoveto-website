# Short version of the hub, 2 January 2027

Branch `feat/hub-v2`. Five sections: what Zoveto is, what you get, price, trades, contact. Near-black, emerald and jade tones on /hub only. Both films are cut from a real recording of the product.

| Check | Result |
|---|---|
| Automated tests | 241 of 241 pass |
| Typecheck, hub lint, production build | Pass |
| 320, 360, 390, 430, 768, 1024, 1440 px, and 844x390 landscape | No sideways scroll. 4.2 screens long at 390x844 |
| axe (WCAG 2.2 AA and best practice), page, form and film dialog | No violations |
| Campaign on demo and trial links, trade from the address, form errors, both films, page without JavaScript | Work |
| Lighthouse mobile, 3 runs | Performance 97, 99, 97. Accessibility, best practices, SEO 100. LCP 1.9 to 2.3 s, CLS 0 |
| Lighthouse desktop | 100 in all four |

Not repeated: saving an enquiry to the database, email, rate limit and staff pages, because that code did not change. Not tested: real phones, Safari. The results below are for the first version.

# Hub audit and test results, 1 January 2027

Branch `feat/hub`, based on `origin/main` at 58471d5. Production build, local Postgres 16, Chromium.

## Brand audit (app/globals.css)

| Token | Value | Used on the hub for |
|---|---|---|
| --background, --card | #ffffff | Page |
| --surface | #f6f6f7 | Screens, hover, confirmation |
| --foreground | #0a0a0c | Text, Zovi panel, enquiry button |
| --muted | #6b6b70 | Secondary text |
| --border | #e4e4e7 | Dividers, outlines |
| --blue | #4338ca | Main button, links, selected tab, film |
| --red | #b3261e | Form errors |

Typeface: Geist, already self-hosted. Wordmark and icon: the site's own components. The site has no dark mode, so the hub has none. One colour is new: #8a8a90 for form field edges, because the site's border is too faint for WCAG 1.4.11.

## Linked routes

/ · /contact · /signup · /pricing · /product · /compare · /faq · /security · /sla · /company-facts · /implementation · /templates · /owner-dependency-score · /migrate-from-tally · /migrate-from-excel · /whatsapp · /command-center · /ppic-software · /order-to-cash-software-india · /gst-billing-software-india · /modules/{crm, inventory, wms, procurement, finance, hrms, analytics, export} · /industries/{cosmetics-fmcg, manufacturing, distribution, spare-parts-trading, warehousing, stone-marble-tiles} · /go/linkedin/{pranshu-gupta, gourvansh-raina} · /privacy · /terms · /cookie-policy · /hub/zoveto.vcf · one PDF · two videos

## Results

| Check | Result |
|---|---|
| Automated tests | 241 of 241 pass, 14 of them for the hub |
| Typecheck, production build | Pass |
| Lint | Changed files clean. The repo already had 117 problems in other files |
| 320, 360, 375, 390, 414, 768, 1024, 1440 px | No sideways scroll, nothing cut off |
| Main actions visible on first screen with the cookie banner open | Yes at 390x760 |
| axe (WCAG 2.2 AA and best practice), page and dialogs, phone and desktop | No violations |
| Keyboard | Tabs by arrow keys, Escape closes dialogs, focus returns |
| Reduced motion | Film stays on its last frame and is not downloaded |
| 43 internal links and page anchors | All open |
| Enquiry | Saved with phone, industry, campaign and type. Repeat recognised. Addition joined to the same lead |
| Enquiry with the connection cut | Says it was not sent, keeps the text |
| Rate limit | 21st post in 15 minutes refused (429) |
| Demo booking from a QR visit, cookies declined | Lead saved with hub, qr, business-card |
| Cookie choice open, then accepted, then declined | One anonymous count; normal events; nothing |
| Dashboard and QR download without signing in | Refused (401) |
| Bad campaign, size or format in a QR request | Refused (400) |
| Existing pages (home, contact, signup, pricing, whatsapp, get-a-demo, FMCG) | No script errors, Razorpay still loads |

## After the change to the new product design

Re-run on this version: automated tests, typecheck, build, lint of hub files, axe (page, screen and film dialogs at 390, 844 and 1280 px), screens and film at 390, 820, 844 and 1280 px, and Lighthouse. The enquiry, consent, QR and staff-page checks above were not repeated, because that code did not change. Two faults were found and fixed: the film's top edge was cut off in its desktop dialog, and a replaced picture could stay in the image cache.

## Lighthouse, local production build

| | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| Hub, mobile, 3 runs | 91, 99, 99 | 100 | 100 | 100 | 1.4 s | 0 | 130 to 380 ms |
| Hub, desktop | 100 | 100 | 100 | 100 | 0.4 s | 0 | 10 ms |

Simulated mid-range phone on slow 4G. Google's own tags could not load in the test network, so expect a little more script once a visitor accepts cookies. Field LCP and INP need real traffic.

## QR codes

All 24 exported files decode to the right address. In a simulated photo (tilted, blurred, noisy, low contrast) 23 of 24 decoded; the same brochure code passed in its PDF and PNG forms. This does not replace scanning a printed proof.

## Security

Campaign values are checked against a strict pattern in the browser and again on the server. No redirect is built from input. Staff pages need the existing login. No secret, private founder contact or customer data is in the page. External links use noopener.
`robots.txt` on rocktearrparts.com blocks automated reading, so the reference hub was not opened. The brief's description of it was used instead.
