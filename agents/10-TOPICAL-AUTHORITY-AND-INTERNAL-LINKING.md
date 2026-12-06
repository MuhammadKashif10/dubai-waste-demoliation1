# 10 · Topical authority and internal linking

_Created 2026-12-05. Inputs: clusters (`06` §3), keyword map (`08`), registry (`14`). Current link facts are verified on the live site [V]; everything else is a recommendation [R]._

## 1. What "topical authority" means here

Covering each service topic **completely and once**:
- one commercial pillar (the service page);
- the few genuine questions buyers ask about it, each answered on exactly one article;
- real proof that the business does the work.

It does **not** mean publishing many similar pages. That is scaled-content abuse [O-10], and Google warns against creating pages for query variations [O-13].

### Authority plan per cluster

| Cluster | Pillar | Existing depth [V] | Planned depth [R] | Authority proof needed (owner) | Completeness target |
| --- | --- | --- | --- | --- | --- |
| A Removal of finishes | Tile, marble and ceiling service pages | 3 service pages, 2 posts (marble, ceiling) | I-7, I-8 (merge check) | Removal photos, materials handled | Every removal question in `05` §3.1–3.3 answered once |
| B Interior and partitions | Partition and strip-out pages | 2 service pages, 1 post (strip-out vs demolition) | **I-1**, I-6 | Strip-out photos, handback examples | Permission question owned (I-1); lease-end scenario owned (I-6) |
| C Structural and permits | Building and roof pages | 2 service pages, 1 post (partial demolition) | **I-2**, I-3, I-9 | Demolition photos, registrations (if held) | The permit system explained once (I-2), with the villa (I-3) and roof (I-9) scenarios linking to it |
| D Construction waste | Waste page | 1 service page, 1 post | **None (closed)** | DM permit (WCTT), vehicles, receipts, if held | Deepen the 2 URLs with O-1 facts |
| E Hiring and planning | Home | 1 post (enquiry) | **I-4**, I-5 | Licence facts, real price factors | Choosing (I-4) and cost (I-5) owned |
| F Local | `/areas` | 33 pages | Enrich Tier 1 only | Real jobs per area | Unique share above 50% on Tier 1 |

## 2. Current internal links (baseline) [V]

| From | To | Mechanism |
| --- | --- | --- |
| Every page | Home, services, areas, about, blog, contact | Header and footer |
| Every page | Call and WhatsApp | Floating buttons (not links to pages) |
| Home | 8 services; FAQs | Body |
| `/services` | 8 services (twice: list and chooser table) | Body |
| Service page | 3 related services (from `related` in `lib/services.ts`), 8 popular areas, `/areas`, `/contact?service=` | Sidebar |
| Area page | All 8 services (by group), nearby areas, `/areas`, `/contact?area=` | Body and sidebar |
| Post | 3 related services (from `relatedServices` in `lib/posts.ts`) | Sidebar "Related services" list |
| Post | 3 other posts (the first 3 in the list, **not** chosen by topic) | "More" list (`posts.filter(...).slice(0, 3)` in `app/blog/[slug]/page.tsx`) |
| Post | Contact (CTA), `/blog` | Sidebar and closing CTA |
| **Missing** | **Service page → its articles** (service pages link to no posts); **article → its pillar inside the body text**; **topic-based article → article** links | — |

**Measured 2026-12-05 (crawl, `16`):** `/blog/taking-down-a-false-ceiling` and `/blog/partial-demolition` each have **1 internal inlink** (the `/blog` index only), `/blog/planning-for-construction-waste` has 4, and the other three posts have 7. They aren't in the first-3 "more posts" list, and no service page links to them. **Priority: High.** The fix in §5 (a `pillar` field and topic-based related posts) resolves it without new pages.

Main gap: service pages never send readers to the guides that answer their questions. Posts link to services only from a sidebar list, and their "more posts" list isn't chosen by topic.

## 3. Linking rules [R]

### 3.1 Mandatory links per page type

| Page type | Must link to | Anchor text rule |
| --- | --- | --- |
| Article | Its **pillar service page** once in the first 30% of the body, and once in the closing section | The service's natural name ("false ceiling removal", "strip-out"). **Not** the exact primary keyword with "Dubai" every time |
| Article | 1–2 sibling articles in the same cluster, where relevant | A descriptive question or topic ("how demolition permits work") |
| Article | `/blog/what-to-include-in-a-demolition-enquiry` when it discusses getting a quote | "what to include in your enquiry" |
| Service page | Every article in its cluster (a "Guides" block, plus contextual links in FAQs) | The article's topic, phrased as the question |
| Service page | Related services (existing), popular areas (existing) | Unchanged |
| Area page | Services relevant to the group (`06` §3 cluster F), not only the full list | Service names |
| Home | All service pages (existing); I-4 once published (from the FAQ "How do I choose…") | Service names; "how to choose a demolition contractor" |
| `/services` | Cluster articles under each group (once published) | Topic or question |
| `/blog` | Posts grouped by cluster with the pillar named in each group heading | Cluster names |

### 3.2 Anchor text principles

1. **Descriptive and varied.** Use the natural name of the target page's topic. Rotate between the primary keyword (no more than about 1 in 3 links) and secondary or natural variants.
2. **Never use the same exact anchor for two different URLs.** For example, "strip-out" may point only to the strip-out service page. The post uses "strip-out or demolition".
3. **No "click here", no bare URLs, no keyword-stuffed anchors** (for example "best tile removal Dubai cheap").
4. **Waste anchors** ("construction waste collection", "waste disposal") point only to the waste service page. "Planning for waste" points to the waste-planning post.

### 3.3 Link count and placement

- Body links: about 3–8 per article (pillar, siblings, enquiry guide, official sources). Quality over quantity.
- External links: official sources (`03`, level A or B) open in the same tab, with no `nofollow` needed. Competitor and vendor sites (level D) are never linked.
- Every new URL must receive at least **3 internal links** from relevant pages on the day it publishes: its pillar, a sibling article or the cluster hub, and `/blog` (automatic).

## 4. Link matrix (target state once the planned articles exist)

Rows link **to** the columns. P = pillar link (mandatory). S = sibling or related (recommended). A dash means no link needed.

| From ↓ / To → | Tile svc | Marble svc | Ceiling svc | Partition svc | Strip-out svc | Roof svc | Building svc | Waste svc | Enquiry post | I-2 permit |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| I-7 tile over vs remove | P | S | — | — | — | — | — | S | S | — |
| Marble post (live) | S | P | — | — | — | — | — | S | S | — |
| I-8 marble or polish | — | P | — | — | — | — | — | — | S | — |
| Ceiling post (live) | — | — | P | S | S | — | — | S | S | — |
| I-1 partition permission | — | — | S | P | S | — | — | — | S | S |
| Strip-out vs demolition (live) | — | — | S | S | P | — | S | — | S | — |
| I-6 lease-end strip-out | — | — | S | S | P | — | — | S | S | — |
| Partial demolition (live) | — | — | — | — | — | S | P | S | S | S |
| I-2 permit | — | — | — | — | — | S | P | S | S | (self) |
| I-3 villa process | — | — | — | — | — | S | P | S | S | **P** |
| I-9 roof extension | — | — | — | — | — | P | S | — | S | S |
| Waste post (live) | — | — | — | — | — | — | — | P | S | — |
| I-4 choose contractor | S | S | S | S | S | S | S | S | S | S |
| I-5 cost factors | S | S | S | S | S | S | S | S | P | — |

**Update 2026-12-05:** I-8 was merged into the live marble post, so its row no longer applies. Links for I-10 to I-21 are listed per article in `30-DAY-SEO-CONTENT-PLAN.md` §3 (field 11 plus "add once live"), following the same pillar-first rules.

## 5. Implementation notes (for the later code step) [R]

- Posts already have `relatedServices` (sidebar). Add an explicit `pillar` field (the one service the post supports, as in `08` §3) to each post in `lib/posts.ts`, and derive a "Guides" block on each service page from the posts whose `pillar` matches. Then links run both ways from one data field.
- Today the first `relatedServices` entry already matches the pillar for 5 of the 6 posts. The exception is `what-to-include-in-a-demolition-enquiry`, which supports all services: leave its `pillar` empty and link it from the contact page and from every service page's quote section instead.
- Replace the post page's generic "more posts" list (`slice(0, 3)`) with posts from the same cluster (same pillar or cluster), falling back to the latest.
- Add the pillar link inside the article body text as well. Sidebar-only links are weaker context.
- Keep the `related` service links as they are.
- On area pages, consider showing group-relevant services first (cluster F).
- After adding links, re-run the link check (all internal links 200) and confirm no orphan pages: every URL is linked from at least one non-navigation body link.

## 6. Orphan and depth policy

- No page deeper than 2 clicks from home (true today [V]).
- No orphan URLs. The sitemap is not a substitute for links.
- When a page is removed or merged (for example I-8 into the marble post, or a Tier 3 area), 301 it to the most relevant page and update every internal link to the new target.
