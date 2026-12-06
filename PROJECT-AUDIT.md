# Project audit: dubaidemolitionwaste.com

_Audit date: 2026-12-05. Repository at commit `624c43f` (branch `main`, matching GitHub `MuhammadKashif10/dubai-waste-demoliation1`). Live site: https://dubaidemolitionwaste.com (Hostinger)._

This is a read-only audit. No project files were changed, apart from creating this report.

## How to read this report

Each statement is labelled:

| Label | Meaning |
| --- | --- |
| **[V]** Verified | Checked directly in the repository or on the live site during this audit (method given) |
| **[S]** Sourced | Taken from a third-party web search result on 2026-12-05. Not independently verified |
| **[U]** Unknown | Could not be verified with the access available. Needs the owner or an account |
| **[R]** Recommendation | A proposed action. Not implemented |

Search volumes and rankings were **not measured**. No keyword tool (Search Console data, Ahrefs, Semrush, DataForSEO, Keyword Planner) was available, and Search Console was only verified this week. No figure in this report is a search volume.

---

## 1. Website and business type

| Finding | Evidence |
| --- | --- |
| **[V]** A lead-generation website for a **local service business**: demolition, removal and post-demolition construction-waste work | Home H1 "Demolition and waste services in Dubai"; 8 service pages; no prices, cart or bookings |
| **[V]** Set up as a **service-area business (SAB)**: no public address and no opening hours. Contact is by phone and WhatsApp only | `lib/site.ts`: `address: null`, `openingHours: null`. Schema `HomeAndConstructionBusiness` with `areaServed`, no `address` |
| **[V]** One contact point: **+971 55 765 1866** (call and WhatsApp). No email anywhere on the site | Page check of all 53 URLs: every `tel:` is `+971557651866`, every `wa.me` link is `971557651866`, no email-like strings |
| **[V]** Leads come from call and WhatsApp buttons on every page (header, two floating buttons, page bands) and an enquiry form at `/contact` | `components/FloatingContact.tsx`, `components/Blocks.tsx`, `components/EnquiryForm.tsx` |
| **[V]** Without `ENQUIRY_WEBHOOK_URL`, the form hands the enquiry off to WhatsApp with the details pre-filled (API returns 503 + `fallback: 'whatsapp'`) | `app/api/enquiry/route.ts` |
| **[U]** Whether `ENQUIRY_WEBHOOK_URL` is set on Hostinger | Not tested live, to avoid sending a fake enquiry |
| **[U]** Legal entity, trade licence, years trading, team, Dubai Municipality approvals | None of this is on the site or in the repo. The owner's brief says not to invent it |

## 2. Niche and target market

| Finding | Evidence |
| --- | --- |
| **[V]** Niche: **removal and demolition work inside buildings and of structures, plus clearing the resulting construction waste**, in Dubai only | Service list (section 3), `site.city = 'Dubai'`, `areaServed` = Dubai and 33 named areas |
| **[V]** Property types named in the copy: apartments, villas, offices, shops, restaurants, commercial buildings, warehouses and industrial units | Service `answer` and `body` text in `lib/services.ts`; area group planning notes in `lib/areas.ts` |
| **[V]** Implied audiences: homeowners and tenants renovating; landlords and property managers; office and retail tenants doing a fit-out or lease handback; fit-out contractors; owners of villas and buildings | Copy in services, FAQs and area groups ("handing the unit back at the end of a lease", "new fit-out", "rebuild or extension") |
| **[V]** Language: English only (`<html lang="en">`, `og:locale en_AE`). No Arabic version | `app/layout.tsx` |
| **[V]** Owner constraints recorded: keep all 8 services. **No pages for construction debris, renovation waste, demolition waste or construction waste as separate topics.** No invented credentials, reviews, certifications or addresses | `IMPLEMENTATION-STATUS.md`, Decisions; original brief |

## 3. Services, pages and structure

### 3.1 Services [V] (`lib/services.ts`)

| Group | Service | URL | H1 |
| --- | --- | --- | --- |
| Removal | Floor and wall tile removal | `/services/floor-and-wall-tile-removal` | Floor and wall tile removal in Dubai |
| Removal | Marble and granite removal | `/services/marble-and-granite-removal` | Marble and granite removal in Dubai |
| Removal | Ceiling and false ceiling removal | `/services/ceiling-and-false-ceiling-removal` | Ceiling and false ceiling removal in Dubai |
| Demolition | Roof demolition | `/services/roof-demolition` | Roof demolition in Dubai |
| Demolition | Wall and partition demolition | `/services/wall-and-partition-demolition` | Wall and partition demolition in Dubai |
| Demolition | Interior demolition and strip-out | `/services/interior-demolition-and-strip-out` | Interior demolition and strip-out in Dubai |
| Demolition | Partial and complete building demolition | `/services/partial-and-complete-building-demolition` | Partial and complete building demolition in Dubai |
| Construction waste | Post-demolition construction waste collection, transportation and disposal | `/services/construction-waste-collection-transportation-disposal` | Post-demolition construction waste collection, transportation and disposal in Dubai |

Every service page has an answer-first summary, contact buttons, an image, "What does … involve?", an includes list, "What details help with a quote?", a 4-step "How a job runs", 3–4 FAQs, related services, popular areas, a "Last reviewed" line and an enquiry band.

### 3.2 Page inventory [V] (live sitemap: 53 URLs, all return 200)

| Section | Count | Words in `<main>` (live) | Notes |
| --- | --- | --- | --- |
| Home `/` | 1 | 700 | Hero video, services, process, 5 FAQs |
| `/services` | 1 | 387 | Grouped list and a "Which service do I need?" table |
| Service pages | 8 | 542–626 | See 3.1 |
| `/areas` | 1 | 178 | Searchable area finder (`AreaFinder.tsx`) grouped into 5 groups |
| Area pages | 33 | 370–399 | 5 groups: Old Dubai and the Creek, City centre, Marina and coast, Residential communities, Industrial and logistics |
| `/about` | 1 | 320 | Service area, phone, process |
| `/contact` | 1 | 74 | Contact buttons and enquiry form |
| `/blog` | 1 | 242 | List of posts |
| Blog posts | 6 | 326–480 | Guides on enquiries, strip-out vs demolition, marble, waste planning, partial demolition, false ceilings |
| **Total indexable** | **53** | median 387 | |

Non-HTML routes [V]: `/sitemap.xml`, `/robots.txt`, `/llms.txt`, `/manifest.webmanifest`, `/icon.svg`, `/apple-icon`, `/logo.png`, `/og.jpg`, the IndexNow key file, and `/api/enquiry` (POST, disallowed in robots).

### 3.3 Information architecture [V]

```
Home
├── Services ── 8 service pages (3 groups)
├── Areas ── 33 area pages (5 groups)
├── About
├── Blog ── 6 posts
└── Contact (form)
```

- Header nav: Services, Areas, About, Blog, Contact, plus a call button.
- Footer: phone, WhatsApp, service and area links.
- Breadcrumbs (visible and `BreadcrumbList` schema) on every page except home.
- Internal links in `<main>`: service pages 16, area pages 15, posts 10, home 17, `/areas` 35.
- Click depth: every URL is at most 2 clicks from home.

## 4. Technology stack and architecture [V]

| Layer | Detail |
| --- | --- |
| Framework | **Next.js 15.5.29** (App Router), **React 19.3.1**, TypeScript 5 |
| Rendering | All 53 pages are **statically generated at build time** (`generateStaticParams`, `dynamicParams = false`). One dynamic route: `/api/enquiry` |
| Content source | TypeScript data files, no CMS: `lib/services.ts`, `lib/areas.ts`, `lib/posts.ts`, `lib/site.ts` (the single source of truth for name and phone) |
| SEO helpers | `lib/seo.ts` (`pageMetadata`, Organization/Service/Breadcrumb/ItemList/BlogPosting JSON-LD), `app/sitemap.ts`, `app/robots.ts`, `app/llms.txt/route.ts` |
| Styling | One global stylesheet `app/globals.css` (CSS variables: paper `#fbfbfa`, ink `#292d30`, steel `#8297a0`). No CSS framework |
| Fonts | `next/font`, self-hosted: Bodoni Moda 500 (headings) and Source Sans 3 400/600 (body) |
| Images | `next/image` (AVIF/WebP served live), 22 JPGs plus `hero.mp4` (0.5 MB) in `public/media` (3.4 MB total) |
| Client components | Header menu, hero video (pause control, respects reduced motion), area finder, blog list, enquiry form |
| Security headers | nosniff, Referrer-Policy, X-Frame-Options SAMEORIGIN, Permissions-Policy, HSTS (live) |
| Tooling | ESLint 9 flat config, `npm run typecheck`, `npm run indexnow`. npm audit: 0 vulnerabilities at the last check (2026-12-02) |
| Hosting | **Hostinger** (`platform: hostinger`, `server: hcdn`) with its CDN in front. Deploys from GitHub `main` (a push on 2026-12-03 went live in about 2 minutes) |
| DNS | Hostinger (`dns-parking.com`). ALIAS `@` and CNAME `www` point to the Hostinger CDN. A Google TXT verification record is present |
| Analytics | **None installed** (no GA4, GTM, Clarity, Plausible or similar found in `app/`, `components/`, `lib/`) |
| Repo extras | `.claude/skills/` (11 claude-seo skills), `SEO-AUDIT.md`, `IMPLEMENTATION-PLAN.md`, `IMPLEMENTATION-STATUS.md`, `GEO-ANALYSIS.md`, `.env.example` |

## 5. SEO, AEO, GEO and technical status

### 5.1 On-page SEO [V] (live page check, 53 URLs)

| Check | Result |
| --- | --- |
| Unique `<title>` on every URL | Pass (33–63 characters) |
| Unique meta description | Pass (80–164 characters) |
| Exactly one H1 | Pass on 53/53 |
| Self-referencing canonical | Pass. Query strings canonicalise to the clean URL |
| Open Graph and Twitter cards | Present (per-page title, description, image, `og:type` article on posts) |
| Image alt text | All images have alt text. One is intentionally empty (decorative) |
| Internal links | All resolve (200). Unknown slugs return 404 |
| `noindex` | Only on the 404 page |

### 5.2 Structured data [V]

| Type | Where | Notes |
| --- | --- | --- |
| `HomeAndConstructionBusiness` (+ `ContactPoint`, `areaServed` with 33 `Place`s, `OfferCatalog` with 8 offers, `ImageObject` logo) | **Every page** (about 4.2 KB per page) | No `address`, `openingHours`, `aggregateRating` or `sameAs` (all correctly left out until real) |
| `WebSite` | Every page | |
| `Service` | Service and area pages | `provider` references the organization `@id` |
| `BreadcrumbList` | 52 pages | |
| `ItemList` | `/services`, `/areas`, `/blog` | |
| `AboutPage`, `ContactPage`, `Blog` | Their pages | |
| `BlogPosting` | 6 posts | **No `datePublished` or `dateModified`** (`publishedAt: null` in `lib/posts.ts`). Author is the organization |
| `FAQPage` | Not used (deliberate; Google retired that rich result in May 2026) | FAQs are visible HTML only |

All JSON-LD blocks parse.

### 5.3 AEO (answer engines) [V]

- Answer-first summary ("In short" or `.answer`) on 8 services, 33 areas and 6 posts.
- 34 FAQs written as questions (5 on home, 29 across services), in native `<details>`.
- Question-style H2s on service and area pages. A "Which service do I need?" situation table on `/services`.
- A 4-step "How a job runs" section on home, about and service pages.

### 5.4 GEO (AI search) [V]

- `robots.txt`: `Allow: /` for every user agent, `Disallow: /api/`. Googlebot, Bingbot, OAI-SearchBot, GPTBot, ChatGPT-User, PerplexityBot, Claude-SearchBot, ClaudeBot and Applebot user agents all received 200 in a live test. Note: that test spoofed user agents from one IP, so it does not prove the real crawlers' IPs are allowed.
- `/llms.txt` exists, generated from site data (optional; Google ignores it).
- IndexNow: key file live. 53 URLs submitted on 2026-12-03 (`202 Accepted`).
- Server-rendered HTML: all content is present without JavaScript.
- **Not present:** Google Business Profile, `sameAs` profiles, reviews, third-party mentions, named people or authors, real project evidence.
- **[V]** Grounding check (2026-12-03, `GEO-ANALYSIS.md`): the site did not appear for the 5 test queries, brand query included. This is expected for a domain launched that week.

### 5.5 Technical SEO [V]

| Check | Result |
| --- | --- |
| HTTPS, HSTS | Pass |
| `http://` → `https://` | 301, one hop |
| `https://www` → apex | 308, one hop |
| `http://www` → apex | **Two hops** (301 to `https://www`, then 308 to the apex) |
| Trailing slash `/services/` | 308 to `/services` |
| Upper case `/Services` | 404 (no duplicate content) |
| Compression | gzip (no Brotli) |
| TTFB (CDN HIT) | About 0.5–0.95 s from this location |
| HTML cache | `s-maxage=31536000` at the CDN. Purged on deploy (new content was live about 2 min after a push) |
| Static JS/CSS | `max-age=31536000, immutable` |
| `/media/*` images | Hostinger serves `max-age=604800` (7 days), overriding the 1-year header in `next.config.mjs`. `hero.mp4` has **no** `Cache-Control` |
| Sitemap | 53 URLs, `application/xml`, `lastmod` on services and areas (`2026-12-03`), none on posts (no dates) or core pages |
| Lighthouse (mobile, run locally against the same build, because the live site returned 403 to Lighthouse) | Home: Performance 97, Accessibility 100, Best practices 100, SEO 100, LCP 2.3 s, CLS 0, TBT 110 ms. Service page: 98/100/100/100, LCP 2.3 s, CLS 0.006 |
| Lighthouse against the **live** site | **Failed with HTTP 403**, twice: Hostinger's CDN refused the automated headless browser |
| Core Web Vitals field data (CrUX) | **[U]** None yet (new site). The PageSpeed API quota was exhausted on 2026-12-05 |
| Search Console | **[V]** Domain property verified by DNS TXT; sitemap submitted by the owner. **[U]** Indexing and coverage data not yet available |

## 6. Keywords, content strategy and audience

### 6.1 Keywords the site targets now [V] (from titles and H1s)

| Page type | Primary phrase pattern (live title) |
| --- | --- |
| Home | "Demolition and Waste Services in Dubai" |
| `/services` | "Demolition and Removal Services in Dubai" |
| Services | "{Service} in Dubai", e.g. "Floor and Wall Tile Removal in Dubai", "Interior Demolition and Strip-Out in Dubai", "Construction Waste Collection and Disposal in Dubai" |
| Areas | "Demolition and Removal in {Area}, Dubai" |
| Blog | Informational: "strip-out or demolition", "partial demolition", "false ceiling", "before marble and granite come up", "construction waste planning", "demolition enquiry" |
| Contact | "Call or WhatsApp +971 55 765 1866" |

### 6.2 Content strategy as built [V]

- Hub and spoke: home → services hub → 8 service pages; areas hub → 33 area pages; blog → 6 guides. Services link to related services and 8 popular areas; areas link to all services and nearby areas.
- Answer-first, factual and plain language. No prices, timings, licences or reviews (by design, until the owner supplies real ones).
- The core message is one enquiry covering both the removal or demolition and the waste afterwards.

### 6.3 Audience signals in the copy [V]

Homeowners and tenants (apartments, villas), offices, shops and restaurants (refits, lease handback), contractors and landlords (strip-outs, partial demolition), and industrial units (Al Quoz, Jebel Ali, DIP). **[U]** Which audience actually brings the most leads is unknown: there is no analytics or CRM data.

## 7. Issues, gaps and opportunities

Priority: **High** (materially limits rankings, trust or leads), **Medium** (clear improvement), **Low** (nice to have).

### 7.1 High

**H1. The 33 area pages are mostly templated.** [V]
- 5-word-shingle overlap between pages in the same group (live): Dubai Marina vs JLT **66%**, Al Quoz vs Jebel Ali **67%**. Across groups: Dubai Marina vs Deira 43%.
- For comparison: two service pages overlap 24%, two blog posts 18%.
- Each area page has a unique intro of about 40–60 words. The rest (group planning notes, the full service list and "What to tell us") repeats.
- Google's spam policies name doorway pages ("substantially similar pages … closer to search results than a clearly defined, browseable hierarchy").
- [R] Watch Search Console for "Crawled – currently not indexed" on area URLs. Add genuinely local detail only where it is real (completed jobs, the building types actually worked on, access notes the owner can confirm).
- [R] If many stay unindexed, consider consolidating weaker areas into their group, or `noindex`ing them, and keep the strongest.
- [R] Do not add more area pages.

**H2. No off-site entity or trust signals.** [V]
- `site.sameAs` is empty. There is no Google Business Profile, no reviews and no directory listings linked.
- A competitor with a Google Business Profile and reviews appears in results for "demolition company Dubai" and "interior strip-out demolition company Dubai" [S]: Kaser Al Sahra Wrecking & Demolition Works, a 4.9 rating from 28 reviews per search snippet.
- [R] Create a Google Business Profile (service-area business), get real reviews, list in a few UAE directories with an identical name and phone, then add the URLs to `sameAs`.

**H3. Weak first-hand experience (E-E-A-T).** [V]
- No named people, no project case studies and no captions tying photos to real jobs. The About page is 320 words.
- **[U]** Whether the current images are real project photos (the repo notes ask the owner for "real project photos", implying they are not).
- Competing guides stress licensing ("confirm the company's Dubai Municipality … approvals" [S]). Dubai Municipality publishes licensing criteria for wrecking and demolition contracting [S].
- [R] With real evidence only: short case studies (property type, area, scope, before and after), the team or founder, and licence or approval numbers the business actually holds.

**H4. No analytics or conversion tracking.** [V]
- Nothing measures visits, call clicks, WhatsApp clicks or form hand-offs, so the content and SEO work cannot be judged on leads.
- [R] Add privacy-respecting analytics (GA4 or a lightweight alternative) with events on `tel:`, `wa.me` and the form. Check the UAE privacy requirements first.

### 7.2 Medium

**M1. Doubled "Dubai" in 8 area titles and descriptions.** [V] For example "Demolition and Removal in **Downtown Dubai, Dubai**". The same happens for Bur Dubai, Dubai Marina, Dubai Hills Estate, Dubai Sports City, Dubai Silicon Oasis, Dubai Investments Park and Dubai South. [R] Leave out ", Dubai" when the area name already contains "Dubai".

**M2. Titles and H1s miss the commercial wording searchers and competitors use.** [V] Competitors and directories use "demolition company / contractors Dubai" [S]. No title uses "company" or "contractor".
- Generic H1s: `/services` "Services in Dubai", `/about` "About", `/blog` "Blog", `/contact` "Discuss a project".
- [R] Once Search Console shows real queries, test adding "company" or "contractor" to the home and `/services` titles and H1s.
- [R] Give hub H1s descriptive wording.
- No volumes were measured. Validate with Search Console data first.

**M3. Very long H1 on the construction waste page.** [V] "Post-demolition construction waste collection, transportation and disposal in Dubai" (84 characters). The title is already shortened. [R] A shorter H1, keeping the full name in the summary.

**M4. Blog is thin and undated.** [V]
- 6 posts of 326–480 words. No `datePublished` in schema or in the sitemap. The author is only the organization.
- [R] The owner supplies the real first-publish dates.
- [R] Expand posts using the owner's actual experience.
- [R] Grow the blog around questions buyers ask (section 7.4), within the owner's rule of no stand-alone debris, renovation-waste or construction-waste topic pages.

**M5. Hostinger blocks automated browsers.** [V] Live Lighthouse got HTTP 403 twice, while spoofed crawler user agents got 200. **[U]** Whether Google's own tools (PageSpeed Insights, the URL Inspection live test, the Rich Results Test) are affected. [R] The owner should run those tools, and relax Hostinger bot protection if they fail.

**M6. The Organization schema is repeated in full on all 53 pages.** [V] About 4.2 KB per page, with 33 `Place` and 8 `Offer` nodes, so 1,782 `Place` nodes site-wide. It is valid but redundant. [R] Output the full entity on home (and perhaps About and Contact), and reference it by `@id` elsewhere.

**M7. Form delivery is unconfirmed on live.** **[U]** [R] The owner sends one real test enquiry and confirms where it arrives (webhook or WhatsApp hand-off).

### 7.3 Low

| # | Finding | [R] |
| --- | --- | --- |
| L1 | [V] `http://www` takes two redirect hops (Hostinger HTTPS rule first) | Hostinger setting. Harmless for SEO |
| L2 | [V] `/media` cached 7 days (not 1 year); `hero.mp4` has no `Cache-Control` | Hostinger CDN cache rules |
| L3 | [V] Lighthouse: about 11 KB of legacy JS polyfills, about 30 KB image savings, render-blocking CSS (est. 170–350 ms on service pages) | Optional: a browserslist target; inline critical CSS |
| L4 | [V] gzip only, no Brotli | Hostinger setting if available |
| L5 | [V] No Arabic version | **[U]** demand. Consider only with a native speaker; it needs hreflang and real translation |
| L6 | [V] `package.json` lists `next: ^15.1.0` (the installed version is 15.5.29) | Pin to the tested range |
| L7 | [V] No `lastmod` on core pages and posts | Add once real dates exist |

### 7.4 Content gaps [R] (topics competitors cover or buyers ask that the site does not answer)

Each item needs facts from the owner or official sources; none should be written from assumption:

1. **Cost and what affects price.** Competitors publish ranges, e.g. a blog claims AED 15,000–35,000 for residential interior demolition [S, unverified]. The site has no pricing guidance. Even "what drives the price" without numbers would answer a common question.
2. **Timelines** for typical jobs (owner-supplied).
3. **Permits and approvals:** building management, community NOCs, Dubai Municipality or free-zone authority (Trakhees, DDA) [S]. This needs official sources.
4. **What happens to the waste:** sorting, licensed transport, approved disposal or recycling facilities, disposal receipts. Dubai Municipality publishes C&D waste collection and transport guidelines and a site-sorting circular [S].
5. **Property-type angles:** villa vs apartment vs office vs restaurant strip-out (as sections or FAQs within existing pages, to avoid new thin pages).
6. **Comparisons:** removal vs demolition vs strip-out (partly covered); tile removal vs overlaying.
7. **Proof:** case studies, before and after, and reviews once real.

### 7.5 Already in good shape [V] (no action needed)

- Contact consistency (one phone, no email) across all 53 pages.
- Unique metadata, canonicals, a single H1, breadcrumbs and a clean URL structure.
- Static, fast pages: Lighthouse 97–98 mobile performance (local), CLS about 0.
- Accessibility 100 in Lighthouse (local). The menu supports Escape and focus return. The video has a pause control and respects reduced motion.
- Valid structured data with no invented facts.
- Search Console verified, sitemap submitted, IndexNow working.

## 8. Competitors and positioning

### 8.1 Who appeared in searches (WebSearch, 2026-12-05) [S]

| Name | What the results show | Source |
| --- | --- | --- |
| Kaser Al Sahra Wrecking & Demolition Works (Al Quoz 3) | Building, villa, interior and warehouse demolition. Says it is registered with Dubai Municipality, DDA and Trakhees. Google Business Profile with a 4.9 rating (28 reviews) in the snippet | [Google Business Profile](https://business.google.com/v/kaser-al-sahra-wrecking-demolition-works/011703137163445065543/df6e/_) |
| DubaiClean (dubaiclean.com) | A broad maintenance and cleaning site with many demolition, false-ceiling and marble articles; ranks across many of the test queries | [Demolition services](https://dubaiclean.com/technical-services/demolition-services-in-dubai), [False ceiling](https://dubaiclean.com/false-ceiling-services-dubai-renovation-guide/) |
| 3D Demolition Company LLC (Palm Jumeirah) | 4.3 rating from 22 reviews on magicpin | [magicpin](https://magicpin.com/uae/Dubai/Palm-Jumeirah/Other/3d-Demolition-Company-Llc/store/227446a) |
| Almrooj Building Contracting and Demolition (Al Nahda) | Controlled and robotic demolition, asbestos, waste | [Leadstal](https://www.leadstal.com/sb/almrooj-building-contracting-and-demolition-company) |
| Master Skip, Globalex, Trashco, Averda | Skip hire and waste management. Master Skip is described as Dubai Municipality-approved by a third party | [Bayut](https://bayut.com/mybayut/waste-management-companies-uae), [Yellow Pages UAE](https://www.yellowpages-uae.com/uae/waste-removal) |
| Directories and classifieds | Buildeey, Yellow Pages UAE, Dubizzle and Gulf News classifieds rank for tile and strip-out queries | [Buildeey](https://buildeey.com/ae/demolition/dubai), [Dubizzle](https://dubai.dubizzle.com/community/home-maintenance/renovations-and-general-contracting/2026/5/7/tile-repair-replacement-services-fast-prof-2-782---9086f65fd26f4d6db555b71815a1565d/) |
| Official sources that rank for waste questions | Dubai Municipality C&D waste guidelines and circulars; licensing criteria for demolition contracting | [DM C&D guideline](https://dmpmedia.dm.gov.ae/uploads/2026/06/3-CD-Waste-Collection-and-Transportation.pdf), [DM licensing criteria](https://www.dm.gov.ae/wp-content/uploads/2020/06/Criteria-for-licensing-evaluating-Wrecking-Demolition-contracting.pdf) |

**Limits:** a handful of queries through one search tool, US-based, as a proxy. Not UAE SERP positions, not measured rankings, and competitor claims are unverified.

### 8.2 Observations [S] and positioning opportunities [R]

1. **Results are fragmented and low quality.** Most results were classifieds, directories, generalist maintenance blogs or guest posts, not specialist removal and demolition pages. [R] Position as the specialist that covers both the removal or demolition and the waste, with clear, specific pages. The site already does this structurally.
2. **Removal-only intent is underserved.** For "who removes marble flooring in a Dubai villa" and "tile removal service Dubai", results were mostly polishing and tiling firms whose pages do not answer the removal question. [R] The tile, marble and ceiling removal pages are the clearest early opportunity. Strengthen them with real job evidence.
3. **Trust is decided by licensing and reviews.** Competitors lead with registrations and ratings. [R] Show real approvals and reviews as soon as they exist. Without them, the site is at a disadvantage on "company" and "contractor" queries.
4. **Waste compliance is a differentiator.** Searches about waste return Dubai Municipality rules, not companies. [R] If the business really uses licensed transport and approved disposal and can provide receipts, say so, with sources, inside the existing waste service page and FAQs (not new waste-topic pages, per the owner's rule).

## 9. Prioritised recommendations [R] (not implemented)

| # | Action | Needs | Priority |
| --- | --- | --- | --- |
| 1 | Google Business Profile, then real reviews, then `sameAs` | Owner | High |
| 2 | Analytics with call, WhatsApp and form events | Owner decision + code | High |
| 3 | Real proof: project photos, 3–5 short case studies, licence or approval numbers | Owner | High |
| 4 | Monitor area-page indexing; enrich with real local detail or consolidate | Search Console data + owner | High |
| 5 | Fix the doubled "Dubai" in 8 area titles | Code | Medium |
| 6 | Descriptive hub H1s; test "company/contractor" wording once queries are known | Search Console data + code | Medium |
| 7 | Blog: real dates, expand existing posts, add buyer-question guides (cost drivers, permits, timelines) from owner facts and official sources | Owner + content | Medium |
| 8 | Confirm Google tools aren't blocked by Hostinger; relax bot protection if they are | Owner (hPanel) | Medium |
| 9 | Slim the per-page Organization JSON-LD | Code | Medium |
| 10 | Send a real test enquiry to confirm delivery | Owner | Medium |
| 11 | Hostinger: cache rules for `/media`, Brotli, single-hop `http://www` redirect | Owner (hPanel) | Low |
| 12 | Recheck AI and search visibility and Search Console coverage on **2027-01-03** | — | Ongoing |

## 10. Method and limits

- **Repository:** file inventory, `package.json`, `npm ls`, and reading `lib/*`, `app/*` and `components/*`.
- **Live site:** a Node script fetched every sitemap URL (titles, H1s, word counts, links, schema types); a 5-word-shingle similarity script; curl checks of headers, redirects and user agents.
- **Lighthouse 12:** run locally against `next start` of the same commit, because the live site returned 403.
- **Competitors:** 4 web searches on 2026-12-05, plus 5 on 2026-12-03.
- **Not available:** Search Console performance or coverage data, CrUX field data, keyword volumes, UAE-localised SERPs, backlink data, Hostinger panel settings, and the business's real credentials and history.
