# 12 · Schema and structured data guidelines

_Created 2026-12-05. Current state verified on the live site [V]; rules from Google's documentation [O-11], [O-13], [O-14], [O-15]. Code lives in `lib/seo.ts` and is rendered by `components/JsonLd.tsx`._

## 1. Principles

1. **Markup describes what is visible and true.** Every value must appear on the page or be a verified business fact (`01` §2). Nothing from the unknowns list (`01` §3) is marked up until the owner supplies it.
2. **Structured data is not required for AI search** [O-13]. It helps understanding and eligibility for some rich results. It is not a ranking lever, so don't add markup for its own sake.
3. **One entity, one `@id`:** `https://dubaidemolitionwaste.com/#organization`. Every other node refers to it.
4. **Validate every change:** Rich Results Test and the Schema.org validator before deploy; JSON must parse (the page check already tests this).

## 2. Current implementation [V]

| Node | Where | Key properties |
| --- | --- | --- |
| `HomeAndConstructionBusiness` (`@id` …/#organization) | **Every page** (about 4.2 KB) | `name`, `url`, `telephone` (+971557651866), `logo` (`ImageObject`, /logo.png 512×512), `image`, `contactPoint` (customer service, AE, English), `areaServed` (City Dubai plus 33 `Place`s), `hasOfferCatalog` (8 `Offer` → `Service`). **No** `address`, `openingHours`, `sameAs`, `aggregateRating` |
| `WebSite` | Every page | `name`, `url`, `publisher` → org |
| `Service` | Service pages (and area pages, with `areaServed` = the area) | `name`, `serviceType`, `description` (answer text), `url`, `image`, `provider` → org, `areaServed` |
| `BreadcrumbList` | 52 pages (all but home) | Matches visible breadcrumbs |
| `ItemList` | `/services`, `/areas`, `/blog` | Child URLs |
| `AboutPage`, `ContactPage`, `Blog` | Their pages | `about` / `publisher` → org |
| `BlogPosting` | 6 posts | `headline`, `description`, `mainEntityOfPage`, `image`, `author` → org. **No `datePublished` or `dateModified`** |
| `FAQPage` | Not used | Deliberate [O-15] |

## 3. Eligibility notes

- **LocalBusiness rich results require `address`** [O-11]. As a service-area business without a published address, the site **is not eligible** for LocalBusiness rich results. The local pack depends on the **Google Business Profile**, not on schema. Keep the entity markup for understanding, but don't add a fake or partial address to "qualify".
- **Review and rating markup:** Google describes review markup for sites that review *other* businesses [O-11]. **Never mark up reviews of this business on its own site**, even when real reviews exist (they belong on the GBP).
- **Article:** no required properties; `author`, `datePublished`, `dateModified`, `headline` and `image` are recommended [O-14].
- **FAQ:** the rich result was retired (recorded 7 May 2026 [O-15], level B: re-check before changing).

## 4. Rules per page type

| Page type | Required nodes | Allowed additions (only with verified data) | Never |
| --- | --- | --- | --- |
| Home | Full org entity, `WebSite` | `sameAs` (GBP, directories, social) once they exist; `identifier` (trade licence no.) if the owner wants it public | Address, hours, ratings, `priceRange` without owner data |
| Service page | `Service` (provider → `@id`), `BreadcrumbList`, **org by reference** (see §5) | `offers` only with real pricing from the owner; `image` from real job photos | `aggregateRating`, `review`, `FAQPage`, `HowTo` |
| Area page | `Service` with `areaServed` = `Place` "{Area}, Dubai", `BreadcrumbList` | — | Separate `LocalBusiness` per area (implies locations that don't exist) |
| Article | `BlogPosting`, `BreadcrumbList` | `datePublished` / `dateModified` (real), `author` `Person` (real, `url` → `/about` or a profile), `about` → the service | Fabricated author, refreshed dates without changes |
| `/about` | `AboutPage` → org | `founder`, `employee` (`Person`) once real people are named | — |
| `/contact` | `ContactPage` → org | — | `email` (there is none) |
| Hubs | `ItemList`, `BreadcrumbList` | — | — |

## 5. Recommended changes (not implemented) [R]

| # | Change | Why | Priority |
| --- | --- | --- | --- |
| S-1 | Output the **full** org node only on `/` (optionally also `/about` and `/contact`); on other pages emit a minimal `{ "@id": ".../#organization" }` reference (or `name`, `url` and `telephone` only) | Removes about 4 KB × 50 pages of repeated data, including 1,782 `Place` nodes site-wide; the entity is still connected by `@id` | Medium |
| S-2 | Add `datePublished` (and `dateModified` when relevant) to `BlogPosting` as soon as the owner supplies real dates; add posts to the sitemap with `lastmod` | Recommended by Google [O-14]; freshness clarity | Medium (owner) |
| S-3 | Add `sameAs` with the GBP URL and directory profiles when they exist | Entity consolidation for AI and Knowledge Graph | High (after GBP) |
| S-4 | Add `author` `Person` to articles once a real, named author or reviewer exists | E-E-A-T [O-12], [O-14] | Medium (owner) |
| S-5 | Add `about` (→ the pillar `Service` URL) on each `BlogPosting` | Ties articles to their cluster | Low |
| S-6 | Use real job photos for `Service.image` once available | Accuracy | Low (owner) |
| S-7 | Keep `areaServed` on the org, but consider listing only the City plus the 5 groups (not 33 places) once S-1 is done | Lighter, still accurate | Low |

## 6. JSON-LD templates (reference)

Values in `{braces}` must come from verified data. Don't publish a node with a placeholder.

**Article (target state):**

```json
{
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": "{H1}",
  "description": "{meta description}",
  "mainEntityOfPage": "https://dubaidemolitionwaste.com/blog/{slug}",
  "image": ["https://dubaidemolitionwaste.com/media/{image}.jpg"],
  "datePublished": "{YYYY-MM-DD from owner}",
  "dateModified": "{YYYY-MM-DD only if materially updated}",
  "author": { "@type": "Person", "name": "{real name}", "url": "https://dubaidemolitionwaste.com/about" },
  "publisher": { "@id": "https://dubaidemolitionwaste.com/#organization" },
  "about": { "@type": "Service", "@id": "https://dubaidemolitionwaste.com/services/{pillar}#service" }
}
```

(Until a real author exists, keep `"author": { "@id": ".../#organization" }`. Adding a `#service` `@id` to the `Service` nodes is part of S-5.)

**Organization reference on non-home pages (S-1):**

```json
{ "@context": "https://schema.org", "@id": "https://dubaidemolitionwaste.com/#organization" }
```

## 7. Validation and monitoring

| When | Check |
| --- | --- |
| Before each deploy that touches `lib/seo.ts` | `npm run build`; the page check script (JSON-LD parses on all URLs); Rich Results Test on 1 page per type |
| After deploy | Search Console → Enhancements (Breadcrumbs, any Article reports); URL Inspection on a changed page |
| Monthly | GSC enhancement errors; spot-check that schema values still match visible content (phone, names) |
