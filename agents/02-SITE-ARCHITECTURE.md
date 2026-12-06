# 02 · Site architecture and URL structure

_Verified against the live sitemap and the repo on 2026-12-05 (commit `624c43f`). Labels as in `00-ROADMAP.md`._

## 1. Hierarchy [V]

```
/                                   Home (depth 0)
├── /services                       Services hub (depth 1)
│   ├── Removal
│   │   ├── /services/floor-and-wall-tile-removal
│   │   ├── /services/marble-and-granite-removal
│   │   └── /services/ceiling-and-false-ceiling-removal
│   ├── Demolition
│   │   ├── /services/roof-demolition
│   │   ├── /services/wall-and-partition-demolition
│   │   ├── /services/interior-demolition-and-strip-out
│   │   └── /services/partial-and-complete-building-demolition
│   └── Construction waste
│       └── /services/construction-waste-collection-transportation-disposal
├── /areas                          Areas hub (depth 1), 33 area pages in 5 groups (depth 2)
├── /about
├── /blog                           Blog hub (depth 1), 6 posts (depth 2)
└── /contact                        Contact and enquiry form
```

Every indexable URL is at most 2 clicks from home. [V]

## 2. Complete URL inventory (53 indexable URLs) [V]

### 2.1 Core (6)

| URL | Template | H1 (live) | Role |
| --- | --- | --- | --- |
| `/` | `app/page.tsx` | Demolition and waste services in Dubai | Brand and head-term page |
| `/services` | `app/services/page.tsx` | Services in Dubai | Services hub, service chooser table |
| `/areas` | `app/areas/page.tsx` | Areas we cover in Dubai | Areas hub, area finder |
| `/about` | `app/about/page.tsx` | About | Entity and trust page |
| `/blog` | `app/blog/page.tsx` | Blog | Guides hub |
| `/contact` | `app/contact/page.tsx` | Discuss a project | Conversion |

### 2.2 Services (8), template `app/services/[slug]/page.tsx`, data `lib/services.ts`

| URL | Group | Short name (used in the title) |
| --- | --- | --- |
| `/services/floor-and-wall-tile-removal` | Removal | Floor and Wall Tile Removal |
| `/services/marble-and-granite-removal` | Removal | Marble and Granite Removal |
| `/services/ceiling-and-false-ceiling-removal` | Removal | Ceiling and False Ceiling Removal |
| `/services/roof-demolition` | Demolition | Roof Demolition |
| `/services/wall-and-partition-demolition` | Demolition | Wall and Partition Demolition |
| `/services/interior-demolition-and-strip-out` | Demolition | Interior Demolition and Strip-Out |
| `/services/partial-and-complete-building-demolition` | Demolition | Building Demolition |
| `/services/construction-waste-collection-transportation-disposal` | Construction waste | Construction Waste Collection and Disposal |

Each service page has the same section order: answer, contact buttons, image, "What does … involve?", includes list, "What details help with a quote?", process, FAQs, then a sidebar (card, related services, popular areas), a "Last reviewed" line and an enquiry band.

### 2.3 Areas (33), template `app/areas/[slug]/page.tsx`, data `lib/areas.ts`

| Group | Areas (slug under `/areas/`) |
| --- | --- |
| Old Dubai and the Creek (7) | `deira`, `bur-dubai`, `al-karama`, `oud-metha`, `al-garhoud`, `al-qusais`, `mirdif` |
| City centre (4) | `downtown-dubai`, `business-bay`, `difc`, `al-jaddaf` |
| Marina and coast (7) | `jumeirah`, `umm-suqeim`, `dubai-marina`, `jumeirah-beach-residence`, `palm-jumeirah`, `jumeirah-lake-towers`, `al-sufouh` |
| Residential communities (10) | `al-barsha`, `dubai-hills-estate`, `arabian-ranches`, `jumeirah-village-circle`, `motor-city`, `dubai-sports-city`, `the-springs`, `damac-hills`, `al-furjan`, `dubai-silicon-oasis` |
| Industrial and logistics (5) | `al-quoz`, `jebel-ali`, `dubai-investments-park`, `ras-al-khor`, `dubai-south` |

Each area page has: a unique intro (about 40–60 words); group planning notes (shared within the group); every service listed by group; "What should I tell you about a project in …?"; a sidebar CTA and nearby areas.

Shared wording [V]: about **66–67% of 5-word phrases are shared** between pages in the same group, and about 43% across groups (see `07`).

Popular areas linked from every service page [V]: `business-bay`, `dubai-marina`, `downtown-dubai`, `jumeirah`, `palm-jumeirah`, `al-barsha`, `deira`, `al-quoz`.

### 2.4 Blog (6), template `app/blog/[slug]/page.tsx`, data `lib/posts.ts`

| URL | Title | Words in `<main>` | Date |
| --- | --- | --- | --- |
| `/blog/what-to-include-in-a-demolition-enquiry` | What to include in a demolition enquiry | 480 | none |
| `/blog/strip-out-or-demolition` | Strip-out or demolition: which does your project need? | 385 | none |
| `/blog/before-marble-and-granite-come-up` | Before marble and granite come up | 340 | none |
| `/blog/planning-for-construction-waste` | Planning for construction waste before work starts | 347 | none |
| `/blog/partial-demolition` | Partial demolition: when part of a building stays | 336 | none |
| `/blog/taking-down-a-false-ceiling` | Taking down a false ceiling during a refit | 326 | none |

### 2.5 Non-page routes [V]

`/sitemap.xml`, `/robots.txt` (allow all, disallow `/api/`), `/llms.txt`, `/manifest.webmanifest`, `/icon.svg`, `/apple-icon`, `/logo.png`, `/og.jpg`, the IndexNow key file, and `/api/enquiry` (POST only).

## 3. Navigation [V]

| Element | Links |
| --- | --- |
| Header | Services, Areas, About, Blog, Contact, plus a Call button |
| Footer | Phone (large), WhatsApp, service links, area links, "Serving all of Dubai" |
| Floating | Call (bottom-left), WhatsApp (bottom-right) on every page |
| Breadcrumbs | Every page except home (visible and `BreadcrumbList`) |
| Service page sidebar | 3 related services, 8 popular areas, `/areas` |
| Area page sidebar | Nearby areas, `/areas` |
| Post | Sidebar contact buttons, closing CTA |

## 4. Data and template model [V]

All content lives in TypeScript data files. There is no CMS:

| Data file | Holds | Drives |
| --- | --- | --- |
| `lib/site.ts` | Name, phone, city, `contentReviewed` date, `sameAs` (empty) | Everything contact-related, schema |
| `lib/services.ts` | 8 services: name, shortName, summary, answer, body, includes, enquiry list, FAQs, related, image | Service pages, `/services`, schema, `llms.txt` |
| `lib/areas.ts` | 5 groups (planning notes) and 33 areas (unique intro) | Area pages, `/areas`, `areaServed` |
| `lib/posts.ts` | 6 posts: title, answer, body, image, `publishedAt` (all null) | Blog |
| `lib/seo.ts` | `pageMetadata`, JSON-LD builders | Titles, canonicals, schema |

**Consequence:** a new article means adding an entry to `lib/posts.ts` and an image in `public/media/`. A new page type means a new route folder. Both are code changes that need separate approval.

## 5. URL rules for anything new [R]

1. **Lowercase, hyphenated, English words, no dates, no stop-word padding.** Example: `/blog/partition-wall-removal-permission-dubai`.
2. **Services** stay at `/services/{service}`. Never create `/services/{service}-{area}` (service×area combinations). They would be doorway pages under Google's spam policy [O-10].
3. **Areas** stay at `/areas/{area}`. **No new area URLs** until the existing 33 are indexed and enriched (see `07`).
4. **Articles** go at `/blog/{topic-slug}`. The slug comes from the primary keyword in `14-ARTICLE-REGISTRY.md` and never changes after publishing.
5. **No waste-topic URLs** beyond the two that exist (owner constraint, `01` §7).
6. **No trailing slashes.** Next.js already redirects `/x/` to `/x` with a 308. [V]
7. If a URL ever has to change, add a permanent redirect in `next.config.mjs`, update internal links and the sitemap, and run `npm run indexnow`.

## 6. Technical architecture summary [V]

| Layer | Detail |
| --- | --- |
| Framework | Next.js 15.5.29, React 19.3.1, TypeScript |
| Rendering | All pages static (SSG). `dynamicParams = false`, so unknown slugs return 404 |
| Hosting | Hostinger with its CDN (`hcdn`). Deploys from GitHub `main`. The HTML cache is purged on deploy |
| Metadata | `pageMetadata()`: unique title and description, self-canonical, OG and Twitter. The brand suffix is dropped automatically when a title would exceed 60 characters |
| Sitemap | `app/sitemap.ts`: 53 URLs. `lastmod` on services and areas from `site.contentReviewed`; on posts only when `publishedAt` or `updatedAt` is set |
| Discovery | Search Console (DNS-verified), sitemap submitted, IndexNow (`npm run indexnow`) |
| Known hosting issues | Hostinger returns 403 to automated headless browsers; `http://www` takes 2 redirect hops; `/media` cached for 7 days (see audit 7.2 M5, 7.3) |

## 7. Architecture issues to resolve (from the audit) [R]

| Issue | Recommendation | Detail |
| --- | --- | --- |
| Generic hub H1s ("Services in Dubai", "About", "Blog", "Discuss a project") | Descriptive H1s, mapped in `08` | `07`, `08` |
| 8 area titles say "Dubai" twice | Drop ", Dubai" when the area name contains "Dubai" | `07` §4 |
| 84-character H1 on the waste page | Shorten the H1; keep the full name in the summary | `07` §3 |
| Templated area pages | Enrich or consolidate; no new area pages | `07` §4 |
| Organization JSON-LD repeated in full on every page | Full entity on home only, `@id` references elsewhere | `12` |
| Blog has no dates or authors | Real dates from the owner; a named author once one exists | `11`, `12` |
