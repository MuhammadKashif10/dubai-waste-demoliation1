# SEO, technical and UX audit: dubaidemolitionwaste.com

- **Audit date:** 2 December 2026
- **Scope:** the full Next.js source (every route, component, data file and asset) plus a local production build (`next build`, served with `next start`). The domain is not live yet, so there is no crawl of a live site, no field data (CrUX), no Search Console and no backlink data. Those rows are marked *not measured* below; nothing was estimated in their place.
- **Method:** the `claude-seo` skills installed in `.claude/skills/` (`seo-audit`, `seo-technical`, `seo-content`, `seo-schema`, `seo-local`, `seo-geo`, `seo-sitemap`, `seo-images`, `seo-page`, `seo-plan`). The audit uses their scoring weights, priority definitions and verified-facts rule (no invented credentials, reviews, prices or addresses).
- **Business type detected:** local service-area business (SAB) in Dubai. There is no public street address, so the schema uses `areaServed` and does not include a `PostalAddress`.

## Executive verdict

The codebase was well built: static generation, `next/image`, self-hosted fonts, unique metadata, canonical URLs, breadcrumbs and JSON-LD on every route, and the baseline production build passed. What held it back was the **business layer**, not the framework:

1. **No phone number, WhatsApp or other contact method was shown anywhere**, and the only conversion path (the enquiry form) **returned HTTP 503 in production** until a webhook was configured. At launch, visitors would have had no working way to reach the business.
2. **33 area pages were near-duplicates.** Only the area name changed, which matches the "artificial location page" pattern you asked to avoid.
3. **Service pages were thin** (two short paragraphs each), with no answer-first summary, no FAQs and no conversational query coverage. That gave little for AEO or GEO to work with.
4. **Entity data was incomplete:** no `telephone`, no `areaServed` list and no service catalogue in the Organization schema, so name, phone and service area could not be consistent across the site.

## Score (pre-fix, source audit)

Weights are from `seo-audit`. Scores are a judgement against the skill checklists, based on the source code and a local build. They are not measured field data.

| Category | Weight | Before | Main reasons |
| --- | ---: | ---: | --- |
| Technical SEO | 22 | 78 | Solid foundations. Missing security headers, a broken production form, a lint script that cannot run, a build-root warning and a dependency advisory. |
| Content quality | 23 | 45 | Thin service pages, 33 templated area pages, no FAQs, an About page with no detail. |
| On-page SEO | 20 | 72 | Good titles, H1s and canonicals. Weak CTAs, no phone in titles or snippets, limited internal linking from services to areas. |
| Schema | 10 | 65 | Valid, but the business entity had no phone, no service catalogue and only `City` as `areaServed`. |
| Performance (CWV) | 10 | 85 (lab, estimated) | Static HTML, AVIF/WebP through `next/image`, preloaded poster, 0.5 MB video. **Field data not measured.** |
| AI search readiness | 10 | 40 | No answer-first passages, no Q&A content, an inconsistent entity, no `llms.txt`. |
| Images | 5 | 85 | Descriptive alt text and modern formats. AI-generated imagery must not be captioned as real projects. |
| **Weighted total** | 100 | **≈ 64** | |

## Coverage and limitations

| Data | Status |
| --- | --- |
| Source code, all routes | Audited |
| Local production build and HTML output | Audited |
| Live crawl, redirects, TLS | **Not measured** (domain not deployed) |
| Core Web Vitals field data (CrUX) | **Not measured** |
| Google Search Console, GA4 | **Not available** (needs your accounts) |
| Backlinks, citations, Google Business Profile | **Not measured** (no profile exists yet) |
| Keyword volumes | **Not measured.** Keyword targeting is based on search intent, not on volumes from a paid tool. |

## Findings

Priority definitions: **Critical** = blocks indexing or conversions. **High** = significant ranking or conversion impact. **Medium** = optimisation. **Low** = nice to have.

### Business information and conversion

| # | Priority | Finding | Evidence | Fix |
| --- | --- | --- | --- | --- |
| B1 | Critical | No phone number anywhere on the site | `lib/site.ts`: `phone: null` | Set `+971 55 765 1866` and render it in the header, mobile menu, footer, contact page, service and area CTAs, and schema |
| B2 | Critical | Enquiry form fails in production | `app/api/enquiry/route.ts` returns 503 when `ENQUIRY_WEBHOOK_URL` is unset | Hand the enquiry to WhatsApp with the message pre-filled when no webhook is configured. Keep the webhook path. |
| B3 | High | No WhatsApp link | `whatsapp: null` | `https://wa.me/971557651866` with a pre-filled message |
| B4 | High | The form offers "Email" as a reply method and an "email" field | `components/EnquiryForm.tsx` | Reply methods are now Call or WhatsApp. The field is a `tel` input. |
| B5 | Medium | Email placeholders in code paths | `site.email`, `mailto:` branches in the footer and contact page, `email` in schema | Removed completely |
| B6 | Medium | No call CTA on mobile | Header has only "Discuss a project" | Sticky mobile call and WhatsApp bar, plus a call link in the header |

### Technical SEO

| # | Priority | Finding | Fix |
| --- | --- | --- | --- |
| T1 | High | `npm run lint` cannot run: there is no ESLint config, and `next lint` is deprecated in Next 15.5 | Add `eslint` + `eslint-config-next` (flat config). The script becomes `eslint .`. |
| T2 | Medium | Build warns that it inferred the wrong workspace root (a stray `package-lock.json` in the user's home folder) | Set `outputFileTracingRoot` in `next.config.mjs` |
| T3 | Medium | `npm audit`: PostCSS advisory (high) bundled by `next` | Pin a patched `postcss` through `overrides`. It is build-time only, but still worth clearing. |
| T4 | Medium | No security headers | Add `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy` and HSTS |
| T5 | Low | `robots.txt` uses the non-standard `Host:` directive | Remove it |
| T6 | Low | No `apple-touch-icon`. iOS requests one. | Generate `app/apple-icon` |
| T7 | Low | `README.md` ends with stray UTF-16 bytes | Clean it up |
| T8 | Info | Sitemap `priority` and `changefreq` are ignored by Google | Harmless, kept |
| ✓ | Pass | Unique title, description and canonical on every route. `www` redirects to the apex domain. Unknown slugs return a real 404 (`dynamicParams = false`). `/api/` is disallowed. The sitemap includes image entries. | No change |

### Content quality (E-E-A-T, thin content)

| # | Priority | Finding | Fix |
| --- | --- | --- | --- |
| C1 | High | 33 area pages differ only by the area name | Write a unique, factual paragraph for each area (property types and access considerations), plus guidance per property type. No invented projects or claims. |
| C2 | High | Service pages are thin and not answer-first | Add an answer-first summary, what is included, how a job runs, and FAQs written as conversational questions |
| C3 | Medium | No FAQ content anywhere | Service-level FAQs, plus a general FAQ section on the home page |
| C4 | Medium | The About page has no substance | Add how the business works, the service area and contact details, using only verified facts |
| C5 | Medium | Blog posts have no publish dates, so `BlogPosting` has no `datePublished` | **Owner task.** Dates must be real; none were invented. |
| C6 | Info | Imagery is AI-generated mood imagery | Never caption it as company work. Replace with real project photos. |

### On-page SEO

| # | Priority | Finding | Fix |
| --- | --- | --- | --- |
| O1 | Medium | Service pages link to `/areas` but to no specific areas | Add links to popular areas |
| O2 | Medium | Meta descriptions do not mention the phone number or WhatsApp | Add the call-to-action to key descriptions, within the length limits |
| O3 | Low | The home page H1 ends in a full stop and does not mention the phone or answer intent | Keep the H1, and add an answer-first intro line with the phone number |
| ✓ | Pass | One H1 per page, logical H2/H3 order, breadcrumbs (visible and in JSON-LD), descriptive link text | |

### Schema and structured data

| # | Priority | Finding | Fix |
| --- | --- | --- | --- |
| S1 | High | `HomeAndConstructionBusiness` has no `telephone` | Add `telephone` and a `contactPoint` (customer service, `areaServed` AE, languages en and ar only if confirmed, so **en only**) |
| S2 | Medium | `areaServed` is just `City: Dubai` | Add the Dubai city plus the named service areas |
| S3 | Medium | No service catalogue on the entity | `hasOfferCatalog` listing the 8 services |
| S4 | Info | `FAQPage` rich results were retired on 7 May 2026 | Do **not** add `FAQPage`. Visible FAQs are enough. |
| S5 | Info | `Service` JSON-LD on area pages | Kept, with `areaServed` pointing to the area |

### Performance and images

| # | Priority | Finding | Fix |
| --- | --- | --- | --- |
| P1 | Low | The home hero text uses inline padding (120 px), which stays large on mobile and pushes the H1 down | Use responsive CSS classes |
| P2 | Info | All raster images go through `next/image` with AVIF/WebP and responsive `sizes`. Above-the-fold images use `priority`. | Already meets the WebP requirement. The source JPEGs stay as the originals. |
| P3 | Info | Hero video: 0.5 MB, muted, `preload="metadata"`, poster preloaded, pause control | Pass |

### Accessibility

| # | Priority | Finding | Fix |
| --- | --- | --- | --- |
| A1 | Medium | The mobile menu does not close on Escape | Add Escape handling |
| A2 | Low | Contrast: primary button (ink on steel) is 4.56:1 (AA pass) and muted text is about 5.9:1 (pass) | No change |
| ✓ | Pass | Skip link, landmarks, labelled fields, visible focus, reduced motion, video pause control | |

### AEO / GEO

| # | Priority | Finding | Fix |
| --- | --- | --- | --- |
| G1 | High | No self-contained, quotable answer passages | Put a 40–60 word answer-first summary at the top of each service and area page |
| G2 | Medium | Entity facts (name, phone, service area, services) are not stated consistently | One source of truth in `lib/site.ts`, used by visible copy and schema |
| G3 | Low | No `llms.txt` | Add a small, generated `/llms.txt`. Google Search ignores it, so it is optional and costs almost nothing; it is not presented as a ranking factor. |
| ✓ | Pass | `robots.txt` allows all crawlers, including AI crawlers. Content is server-rendered HTML. | |

## Business-scope note (Phase 6 instruction)

Your brief says not to create pages or services for construction debris, renovation waste, demolition waste or construction waste. The existing site, which the code comments describe as "as supplied by the owner", already has one waste service (*Post-demolition construction waste collection, transportation and disposal*), and the domain itself is *dubaidemolitionwaste.com*. I have **not created any new waste pages**, and I have **not deleted the existing service** without your confirmation. See `IMPLEMENTATION-STATUS.md` → *Blocked / needs decision*.
