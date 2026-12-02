# Implementation status

_Last updated: 2026-12-02_

## Completed

| Phase | Work | Verified by |
| --- | --- | --- |
| 1 · Skills | 11 `claude-seo` skills (AgriciDaniel/claude-seo v2.7.1, MIT) installed to `.claude/skills/`. Markdown only, reviewed before install. No hooks, agents or Python scripts. | The skills load in Claude Code and `seo-audit` ran |
| 2 · Audit | `SEO-AUDIT.md` (about 40 findings with priorities) | |
| 3 · Business info | Phone `+971 55 765 1866` (`tel:+971557651866`) and WhatsApp (`wa.me/971557651866`) in the header, mobile menu, sticky mobile bar, footer, contact, about, every service and area page, blog sidebars and CTA bands. Email removed everywhere (copy, links, schema, form). The form asks for a phone number and offers Call or WhatsApp replies. | Smoke test: no email-like strings, and every `tel:` and `wa.me` link is correct on all 53 URLs |
| 3 · Form | When no webhook is set (or the webhook fails), the form hands off to WhatsApp with the visitor's details pre-filled, instead of returning an error | API: empty → 400, honeypot → 200, real → 503 + `fallback: whatsapp`. Browser: hand-off panel and pre-filled link tested. |
| 4 · SEO | Unique titles (33–63 characters) and descriptions (80–164) on all 53 URLs. The brand suffix is dropped automatically when a title would exceed 60 characters. Canonicals, one H1 per page, breadcrumbs. | Smoke test: 0 issues, no duplicates |
| 4 · Schema | `HomeAndConstructionBusiness`: `telephone`, `contactPoint`, `areaServed` (Dubai plus 33 named areas), `hasOfferCatalog` (8 services). `Service` JSON-LD now uses the answer-first summaries. No `FAQPage` (rich result retired May 2026). | All JSON-LD blocks parse |
| 4 · AEO | Answer-first summaries on 8 service and 33 area pages. 29 service FAQs and 5 home-page FAQs, written as conversational questions. A "How a job runs" process section. | Service pages are now about 640–720 words (previously about 300) |
| 4 · GEO | A unique, factual intro for each of the 33 areas. Planning guidance for each of the 5 property-type groups (towers, villa communities, industrial). Popular-area links on service pages. Consistent name and phone (single source). Generated `/llms.txt`. | Area pages render the area-specific copy |
| 5 · UX / a11y | Responsive hero spacing, Escape closes the mobile menu (focus returns to the toggle), fixed nav-button styling, mobile call bar with safe-area padding, expanded About page, apple-touch icon | Chrome at 1440 px and 390 px: no horizontal overflow, no console errors |
| 5 · Round 2 | All 6 blog posts open with an "In short" answer and end with a call/WhatsApp CTA. The 404 page has contact buttons. The unused Bodoni 400 weight was removed (one less font file). A 512 px PNG logo (`/logo.png`) is used in the Organization schema. | Smoke test: 0 issues. `/logo.png` is 200 image/png. The 404 page shows the tel link. |
| 7 · Production | ESLint 9 flat config (`npm run lint` passes). `npm run typecheck` added. `outputFileTracingRoot` fixes the workspace-root warning. A PostCSS override clears `npm audit` (0 vulnerabilities). Security headers (nosniff, referrer policy, frame options, permissions policy, HSTS). `robots.txt` cleaned up. README fixed. | `next build`: 63 static pages, no warnings. Headers confirmed on `next start`. |

## Blocked / needs your decision

1. **Construction-waste service.** Your brief says not to create pages for construction or demolition waste. No new ones were created. The existing service *Post-demolition construction waste collection, transportation and disposal* (owner-supplied, and part of the domain name) has been **kept**. If it should go, remove it from `lib/services.ts` and the page, sitemap, schema and links update automatically. Waste is also mentioned in the home copy and the blog post "Planning for construction waste".
2. **Building and roof demolition.** Your brief mentions "light demolition and dismantling". If the business does not take on full building or roof demolition, those two services should be removed in the same way.
3. **Process wording.** The "How a job runs" steps and the FAQ answers describe a typical workflow, with no prices, timings or credentials. Please confirm they match how you actually work (`components/Blocks.tsx`, `lib/services.ts`).

## External tasks (need your accounts)

- **Hosting:** deploy (Vercel or any Node host). Point `dubaidemolitionwaste.com` and `www` at it (`www` redirects to the apex domain).
- **Optional webhook:** set `ENQUIRY_WEBHOOK_URL` if you want form submissions delivered somewhere other than WhatsApp.
- **Google Search Console and Bing Webmaster Tools:** verify the domain: set `GOOGLE_SITE_VERIFICATION` / `BING_SITE_VERIFICATION` in hosting (see `.env.example`), no code change needed, then submit `https://dubaidemolitionwaste.com/sitemap.xml`.
- **Google Business Profile:** create it as a service-area business with exactly the same name and phone. Then add its URL to `site.sameAs`.
- **Content the owner must supply:** real project photos (use new file names, because `/media` is cached for a year), blog publish dates (`publishedAt`), opening hours, and any licences or approvals (only with proof).
- **After launch:** check Core Web Vitals field data (PageSpeed Insights or CrUX) and Rich Results Test on the live URLs. None of this could be measured before deployment.
