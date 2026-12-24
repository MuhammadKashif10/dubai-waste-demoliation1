# 07 · Service and location page strategy

_Created 2026-12-05. Inputs: `02` (inventory), `04` (gaps), `06` (intent). Nothing here is implemented: each item is a recommendation for a separately approved change._

## Part 1: Service pages (8)

### 1.1 Role

Each service page is the **only** page targeting its service's commercial keyword (`08`). It serves hire intent (T) and is the pillar of its cluster (`06` §3).

### 1.2 Standard every service page must meet

| # | Element | Current [V] | Standard [R] |
| --- | --- | --- | --- |
| 1 | Title and H1 contain the primary keyword | Yes ("{Service} in Dubai") | Keep; adjust wording per `08` |
| 2 | Answer-first summary (40–80 words) defining the service | Yes | Keep. Must start "{Service} is / takes out …" |
| 3 | What's included (list) | Yes | Add **light demolition and dismantling** items where they really apply (for example dismantling built-in joinery during a strip-out) |
| 4 | What to send for a quote | Yes | Keep |
| 5 | Process | Yes (shared 4 steps) | Owner to confirm it matches reality (outstanding since 2026-12-02) |
| 6 | FAQs (3–4) | Yes | Add 1–2 FAQs from the questions in `05` §3. Never duplicate an article's main question; give a short answer and link the article |
| 7 | **Proof block** | **Missing** | Real photos of real jobs (with captions: property type, area, scope), and later 1–3 short case studies. **Owner-supplied only** |
| 8 | **Trust facts** | **Missing** | Only facts the owner can evidence: licence activity, DM permits, registrations (`03` §5) |
| 9 | Related services, popular areas, contact | Yes | Keep. Add a link to the cluster's article(s) once published (`10`) |
| 10 | Last reviewed date | Yes | Update **only** when the content really changes [O-12] |

### 1.3 Page-specific plan

| Service page | Priority | Specific improvements [R] | Depends on |
| --- | --- | --- | --- |
| `/services/floor-and-wall-tile-removal` | P1 | FAQ "Can new tiles go over old ones?" (short answer, link to I-7); photos of removal (not finished tiling); a one-line disambiguation: removal only, not tiling, regrouting or repair (results are dominated by those services, `16` §2) | Owner photos |
| `/services/marble-and-granite-removal` | P1 | A short disambiguation line: "This page is about taking marble out. For stains and dull floors, polishing is a different service we don't provide." This answers the confused results in `04` | — |
| `/services/ceiling-and-false-ceiling-removal` | P1 | Name the ceiling types (gypsum, tile-and-grid, other) in the includes list; a note that services above the ceiling (AC, sprinklers, lighting) are coordinated with the client's MEP contractor, only if true; a one-line disambiguation: removal only, not installation or repair (`16` §2) | Owner confirmation |
| `/services/wall-and-partition-demolition` | P1 | FAQ "Do I need approval?" with a short answer and a link to I-1; mention gypsum, block and glass partitions (already there) | I-1 published |
| `/services/interior-demolition-and-strip-out` | P1 | Section on office, shop and restaurant strip-outs and lease handback (short, links to I-6); list of what can be dismantled and removed | Owner facts |
| `/services/roof-demolition` | P2 | Note that structural demolition needs a permit and the relevant NOCs, linking to I-2; no fees or timings | I-2 published |
| `/services/partial-and-complete-building-demolition` | P1 | **Shorten the H1** (see `08`); permit overview linking to I-2 and I-3; safety FAQ: "Suspect asbestos? Work stops until a specialist survey; it's hazardous waste with its own permits [O-1]" | I-2 |
| `/services/construction-waste-collection-transportation-disposal` | P1 | **Shorten the H1** (84 characters). Add a factual "How construction waste must be handled in Dubai" section from O-1: licensed activity, registered and covered vehicles, designated facilities, weight receipts, manifests. **Only state that this business does these things if the owner confirms the permits**; otherwise phrase it as "what to expect from a licensed carrier" | Owner permit confirmation |

**Status (2026-12-24):** implemented on all 8 service pages: FAQ answers and body text now render links; each page has a "Related guides" list built from the articles' `relatedServices` (main service first, newest first, up to 8); disambiguation lines added (tiles: removal only; marble: polishing is not offered; ceilings: removal only); FAQ links added (tiles → I-7, I-12; marble → I-23; ceilings → I-41, I-26; walls → I-10, I-1; roof → I-2, I-9; building → I-2); strip-out handback paragraph (→ I-6, I-35, E-2); building permit paragraph (→ I-2, I-3) and the asbestos safety FAQ; the building permit FAQ corrected (in DDA areas the contractor applies, per O-2, not "the owner or consultant"); waste H1 shortened and a "what to expect from a licensed carrier" paragraph added (no claim about the business's own permits). **Still waiting on the owner:** photos (tiles), confirmation of MEP coordination (ceilings), owner facts for the strip-out list, and waste permits.

### 1.4 What a service page must not become

- A long regulatory guide (that's an article's job).
- A list of areas ("we serve Marina, JLT, Downtown…"). That is keyword stuffing [O-10]. Link to `/areas` instead.
- A page making claims without evidence (licensed, approved, insured, "best", "No. 1").

### 1.5 No new service pages

The 8 services are fixed (owner decision). A new service page is created **only** if the owner adds a genuinely new service that isn't on the excluded list (`05` §6), and only after this strategy is updated.

## Part 2: Location pages (33 area pages)

### 2.1 Risk assessment

| Evidence | Detail |
| --- | --- |
| Template overlap [V] | About 66–67% of 5-word phrases are shared between pages in the same group; about 43% across groups |
| Unique content [V] | One intro of about 40–60 words per area; the rest is shared group notes plus an identical service list |
| Google policy [O-10] | Doorway abuse covers "multiple … pages targeted at specific regions or cities" and "substantially similar pages … closer to search results than a clearly defined, browseable hierarchy" |
| Mitigating factors [V] | The pages sit in a browseable hierarchy (`/areas` grouped, breadcrumbs, nearby links); each has unique factual intro text; they don't funnel to one page (each lists all services and contacts directly) |
| **Assessment** | **Moderate risk.** Probably not a manual-action case, but likely to be partly unindexed or ignored ("Crawled – currently not indexed") if left as is |

### 2.2 Strategy: improve, don't expand

1. **Freeze:** no new area pages, and no service×area pages.
2. **Measure (weeks 2–8 after indexing):** in Search Console, record for each area URL whether it's indexed, its impressions and its queries.
3. **Tier the 33 pages** using that data and the audience fit (`01` §5):

| Tier | Which | Action |
| --- | --- | --- |
| **Tier 1: enrich** | The 8 popular areas (`business-bay`, `dubai-marina`, `downtown-dubai`, `jumeirah`, `palm-jumeirah`, `al-barsha`, `deira`, `al-quoz`) plus any area with real jobs or impressions | Add **real, area-specific** content: completed job examples (owner), building types worked on, access and loading notes the owner knows first-hand. Target unique content above 50% of the page |
| **Tier 2: keep** | Indexed areas with some impressions | Keep; enrich when real jobs happen there |
| **Tier 3: review** | Areas still not indexed after about 8–12 weeks with no impressions and no jobs | Options, in order of preference: (a) enrich with real data; (b) `noindex` and keep for users; (c) merge into the group (301 to `/areas#group`) and remove from the sitemap. Decide with the owner |

4. **Fix titles** [V issue]: drop the duplicate "Dubai" in 8 area titles and descriptions: Bur Dubai, Downtown Dubai, Dubai Marina, Dubai Hills Estate, Dubai Sports City, Dubai Silicon Oasis, Dubai Investments Park, Dubai South. Rule: use "{Area}, Dubai" only when `{Area}` doesn't already contain "Dubai".
5. **Reduce the shared template weight** [R]: show group planning notes in full only on the group's section of `/areas`; on area pages, show a short version and keep the service list compact (names and links, not repeated summaries). This raises the share of unique text without inventing anything.

### 2.3 What counts as genuine area content (allowed)

| Allowed | Not allowed |
| --- | --- |
| Real jobs done in the area (with owner approval: property type, scope, month and year) | Invented projects, "hundreds of jobs in Marina" |
| Building types that publicly characterise the area (already used) | Population figures, landmarks or history padding unrelated to the work |
| Practical access notes the owner knows (loading bays, service lifts, community rules they have met), stated as experience | Claims about specific developers' rules without a source |
| Photos taken in the area | Stock photos captioned as local work |
| A short FAQ only if the question is truly area-specific | The same FAQ copied with the area name swapped |

### 2.4 Area page keyword rule

One keyword pattern per area page: **"demolition and removal in {Area}"** (with "{Area} demolition" as a variant). Service names appear as links, not as keyword targets.

## Part 3: Hub pages

| Hub | Recommendation [R] |
| --- | --- |
| `/services` | Keep the chooser table. H1 more descriptive (see `08`). Add links to the cluster articles once published |
| `/areas` | Group sections are the primary content; each group section holds the full planning notes (see 2.2 point 5). H1 already descriptive |
| `/blog` | Rename H1 to a descriptive guides heading (`08`); group posts by cluster (A–E); show dates once real |
| `/about` | Descriptive H1; expand with real who, how and why (owner) [O-12] |

## Part 4: Acceptance checks for any service or area change

- [ ] The primary keyword is unchanged, or changed in `08` first.
- [ ] Every new fact is verified [V/O] or owner-supplied; nothing invented.
- [ ] No list of areas, no service×area wording.
- [ ] Unique share of an area page is not reduced.
- [ ] "Last reviewed" is updated only if the content materially changed.
- [ ] `13` pre-publish checklist passed.
