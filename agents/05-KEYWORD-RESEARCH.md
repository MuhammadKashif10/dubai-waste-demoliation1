# 05 · Keyword research

_Created 2026-12-05. Inputs: service data (`lib/services.ts`), competitor and search research (`04`), official terminology (`03`)._

## 0. Data honesty statement

- **No search volumes, difficulty scores or CPCs appear in this file.** None were measured: no Search Console data yet, and no Keyword Planner, Ahrefs, Semrush or DataForSEO access.
- Keywords come from:
  - the business's own service vocabulary
  - phrases seen in the search results and competitor pages in `04`
  - official terminology in `03`, such as "demolition permit", "NOC", "C&D waste"
  - question patterns in the results (news and legal Q&A)
- **Priority is qualitative** (method in §2). Re-rank once Search Console shows impressions. That data replaces every judgement here.

## 1. Seed vocabulary

| Concept | Words people use (seen in the results or used by the business) |
| --- | --- |
| Remove | removal, remove, take out, rip out, strip, break out, take down, dismantle |
| Demolish | demolition, demolish, knock down, tear down, wrecking ("wrecking and demolition" appears in DM licensing and competitor names) |
| Strip-out | strip out, strip-out, interior demolition, soft strip, shell and core, back to shell, handover |
| Finishes | tiles, floor tiles, wall tiles, marble, granite, natural stone, false ceiling, gypsum ceiling, suspended ceiling, grid ceiling, partition, gypsum partition, drywall, block wall, glass partition, roof, roof slab |
| Waste | construction waste, C&D waste, demolition debris, debris removal, waste collection, transport, disposal |
| Buyer | company, contractor, contractors, services, near me, cost, price, quote |
| Property | apartment, flat, villa, office, shop, restaurant, warehouse, building |
| Place | Dubai; area names (33 in `02`) |
| Authority terms | demolition permit, NOC, DEWA NOC, Dubai Municipality, DDA, Trakhees, landlord approval, building management |

## 2. Priority method (qualitative)

Each keyword cluster gets three ratings:

| Factor | High | Medium | Low |
| --- | --- | --- | --- |
| **Business value**: would a searcher hire this business? | Ready to hire for a listed service | Researching a job the business does | Wrong service or DIY |
| **Gap**: how poorly the current results serve the intent (`04` §2) | Results are a different service (polishing, installing) or news | Mixed generalist and directory | Strong specialists or officials own it |
| **Fit**: can an existing or planned page serve it without new risky pages? | Exact match to an existing page | A planned article within the rules | Would need a forbidden or doorway page |

**Priority:**
- **P1**: value High, and Gap or Fit High.
- **P2**: value Medium-High with a Medium gap.
- **P3**: everything else in scope.
- **Excluded**: out of scope or forbidden (§6).

## 3. Commercial keyword clusters (one per service page)

### 3.1 Tile removal → `/services/floor-and-wall-tile-removal`

| Role | Keyword |
| --- | --- |
| **Primary** | tile removal Dubai |
| Secondary | floor tile removal Dubai · wall tile removal Dubai · tile removal service Dubai · bathroom tile removal · kitchen tile removal · remove old tiles apartment Dubai |
| Modifiers | company / contractor / cost / near me |
| Questions | How long does tile removal take? · Can new tiles go over old tiles? · What happens to the broken tile and adhesive? |
| Rating | Value **H** · Gap **H** (results are tilers and cleaners) · Fit **H** → **P1** |

### 3.2 Marble and granite removal → `/services/marble-and-granite-removal`

| Role | Keyword |
| --- | --- |
| **Primary** | marble removal Dubai |
| Secondary | marble floor removal Dubai · granite removal Dubai · remove marble flooring villa · marble stairs removal · natural stone removal |
| Disambiguation | "marble removal" vs "marble stain removal" or "marble polishing". The results confuse them (`04` §2) |
| Questions | Can marble be removed without damaging the screed? · Is it worth polishing instead of replacing? · What happens to removed marble? |
| Rating | Value **H** · Gap **H** · Fit **H** → **P1** |

### 3.3 Ceiling removal → `/services/ceiling-and-false-ceiling-removal`

| Role | Keyword |
| --- | --- |
| **Primary** | false ceiling removal Dubai |
| Secondary | gypsum ceiling removal · suspended ceiling removal · ceiling removal Dubai · grid ceiling removal office |
| Questions | Can a false ceiling be removed without touching services above? · Does ceiling removal need approval in an office building? |
| Rating | Value **H** · Gap **H** (installers dominate) · Fit **H** → **P1** |

### 3.4 Wall and partition demolition → `/services/wall-and-partition-demolition`

| Role | Keyword |
| --- | --- |
| **Primary** | partition removal Dubai |
| Secondary | partition wall removal Dubai · gypsum partition removal · wall demolition Dubai · knock down wall apartment Dubai · glass partition removal · drywall removal |
| Questions (informational, go to an article, see §4) | Do I need permission to remove a partition in Dubai? · Can a tenant remove a partition? · Is this wall load-bearing? |
| Rating | Value **H** · Gap **H** · Fit **H** → **P1** |

### 3.5 Interior demolition and strip-out → `/services/interior-demolition-and-strip-out`

| Role | Keyword |
| --- | --- |
| **Primary** | strip out contractor Dubai |
| Secondary | interior demolition Dubai · office strip out Dubai · shop strip out · restaurant strip out Dubai · interior strip out services · soft strip |
| Questions | What is included in a strip-out? · What does shell and core handover mean? · Strip-out or demolition? (existing post) |
| Rating | Value **H** · Gap **M** (fit-out firms) · Fit **H** → **P1** |

### 3.6 Roof demolition → `/services/roof-demolition`

| Role | Keyword |
| --- | --- |
| **Primary** | roof demolition Dubai |
| Secondary | roof removal Dubai · roof slab demolition · villa roof demolition · partial roof demolition |
| Questions | Does roof demolition need a permit in Dubai? · Can part of a roof be removed for an extension? |
| Rating | Value **M-H** · Gap **H** · Fit **H** · Demand likely low [U] → **P2** |

### 3.7 Building demolition → `/services/partial-and-complete-building-demolition`

| Role | Keyword |
| --- | --- |
| **Primary** | building demolition Dubai |
| Secondary | villa demolition Dubai · partial demolition Dubai · house demolition Dubai · demolition of extension or annex · warehouse demolition |
| Questions (informational, go to articles) | How do demolition permits work in Dubai? · Who applies for a demolition permit? · What NOCs are needed? |
| Rating | Value **H** · Gap **M** · Fit **H** → **P1** (commercial), with the permit questions as P1 articles |

### 3.8 Construction waste → `/services/construction-waste-collection-transportation-disposal`

| Role | Keyword |
| --- | --- |
| **Primary** | construction waste collection Dubai |
| Secondary | construction waste disposal Dubai · demolition waste removal Dubai · C&D waste transport Dubai · debris removal after demolition |
| Rule | **All waste keywords map only to this page** (or to the existing `/blog/planning-for-construction-waste` for planning questions). No new waste URLs (owner rule) |
| Rating | Value **H** · Gap **M** (DM docs and skip firms) · Fit **H** (one page only) → **P1, single page** |

### 3.9 Head terms → home and `/services`

| Keyword | Target | Note |
| --- | --- | --- |
| demolition company Dubai | `/` | Strongest local competitors have a GBP and reviews (`04`). **P1, but slow**: depends on off-site signals |
| demolition contractors Dubai | `/` (secondary) | Same intent as above; same page, to avoid cannibalisation |
| demolition services Dubai | `/services` | Hub intent: a list of services |
| demolition and removal services Dubai | `/services` | Current title |
| demolition waste Dubai (brand-adjacent) | `/` | Matches the brand name; waste intent is served by linking to the waste page |

## 4. Informational keyword clusters (articles)

These feed the article plan in `14`. Each row is one intent and one future URL.

**Update 2026-12-05:** I-8 was merged into the existing marble post, and I-10 to I-21 were added after official-source research. The current list is `14` §1 and `08` §4; the schedule is `30-DAY-SEO-CONTENT-PLAN.md`.

| # | Topic (intent) | Primary keyword | Secondary or questions | Supports | Value / Gap / Fit | Priority |
| --- | --- | --- | --- | --- | --- | --- |
| I-1 | Permission to remove a partition | partition wall removal permission Dubai | can a tenant remove a partition · landlord approval partition removal · illegal partition removal | Partition service | H / H (news only) / H | **P1** |
| I-2 | Demolition permit process | demolition permit Dubai | who applies for a demolition permit · DEWA demolition NOC · DDA demolition permit · DM demolition permit | Building and roof services | H / M (officials, fragmented) / H | **P1** |
| I-3 | Villa demolition steps | villa demolition process Dubai | steps to demolish a villa · villa demolition NOC | Building service | H / M / H | **P2** (after I-2, to avoid overlap: I-2 is the permit system, I-3 is the end-to-end villa job) |
| I-4 | Choosing a demolition contractor | how to choose a demolition contractor Dubai | what to check before hiring a demolition company · licensed waste transport Dubai | Home, all services | H / M / H | **P1** |
| I-5 | Cost factors | demolition cost factors Dubai | what affects strip-out cost · tile removal cost factors | All services | H / M (unverified numbers online) / M (no owner prices yet) | **P2** (needs owner input) |
| I-6 | Lease-end strip-out | office strip out lease end Dubai | shell and core handover · reinstatement works | Strip-out service | H / M / H | **P2** (needs owner facts) |
| I-7 | Tiling over vs removing tiles | remove tiles or tile over | can you tile over existing tiles | Tile service | M / H / H | **P2** |
| I-8 | Marble removal vs polishing | marble removal or polishing | replace or restore marble floor | Marble service | M / H / H | **P2**. Merge-check with the existing marble post (`14`) |
| I-9 | Roof removal before an extension | roof removal for extension Dubai | partial roof demolition planning | Roof service | M / H / H | **P3** (needs O-6 read) |

**Existing posts** (keep; each owns one intent, see `14`):

| Post | Owns intent |
| --- | --- |
| `/blog/what-to-include-in-a-demolition-enquiry` | demolition quote information / what to send |
| `/blog/strip-out-or-demolition` | strip-out vs demolition difference |
| `/blog/before-marble-and-granite-come-up` | planning marble and granite removal |
| `/blog/planning-for-construction-waste` | planning construction waste before work (the only waste article) |
| `/blog/partial-demolition` | partial demolition: describing what stays |
| `/blog/taking-down-a-false-ceiling` | false ceiling removal during a refit |

## 5. Local modifiers

- **Rule:** area names attach to **area pages only** (`/areas/{area}`), using the pattern "demolition and removal {area}". Never create service×area keyword targets (`02` §5, [O-10]).
- **Area-page keyword:** "{area} demolition" / "demolition and removal in {area}". One per area, already in place.
- **Highest-value areas** (by audience fit in `01` §5, not by measured demand): Business Bay, Dubai Marina, Downtown Dubai, Jumeirah, Palm Jumeirah, Al Barsha, Deira and Al Quoz (the current "popular areas"), plus JLT, JVC and Al Quoz for strip-outs. Validate against Search Console.

## 6. Excluded keywords (do not target)

| Keyword family | Reason |
| --- | --- |
| construction debris removal (as its own page), renovation waste removal, demolition waste (as its own page), rubbish or junk removal, skip hire | **Owner rule**: no new waste or debris pages. Waste intent goes only to the existing waste page |
| tile installation, tiling, regrouting, marble polishing, crystallisation, false ceiling installation, partition installation, fit-out, renovation contractor | Not offered (the business removes and does not install) |
| asbestos removal / abatement | Hazardous waste needs specific permits [O-1]. Not a listed service. **Only** a safety FAQ ("stop and get a specialist") |
| controlled explosion, blasting | Not offered [U]; separate permit path [O-2] |
| service + area combinations ("tile removal Dubai Marina") as separate pages | Doorway risk [O-10]. Area pages already cover all services |
| Other emirates (Sharjah, Abu Dhabi) | The service area is Dubai only [V] |
| Arabic keywords | No Arabic site. Revisit only with native-quality translation and an owner decision |

## 7. Re-validation plan

1. **Weeks 2–6 after indexing:** export Search Console queries. For each query, check whether it maps to the intended URL in `08`. Log mismatches.
2. **Monthly:** promote keywords with impressions to "measured" and add their real impressions and position in `08`. Downgrade untouched P1s if the data disagrees.
3. **Never** paste volumes from unverified tools into these files. If a paid tool is added later, record the tool and date next to each number.
