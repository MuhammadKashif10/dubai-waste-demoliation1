# 06 · Search intent and topical clusters

_Created 2026-12-05. Inputs: `05` (keywords) and `04` (what the results show for each intent)._

## 1. Intent classes used in this system

| Code | Intent | Searcher wants | Page type that serves it | Example |
| --- | --- | --- | --- | --- |
| **T** | Transactional / hire | Someone to do the job now | Service page | "tile removal Dubai", "strip out contractor Dubai" |
| **C** | Commercial investigation | To compare or check before hiring | Home, `/services`, comparison or "how to choose" article | "demolition company Dubai", "how to choose a demolition contractor" |
| **L** | Local | A provider in a specific area | Area page | "demolition Business Bay" |
| **I-how** | Informational: process | How something works, steps, rules | Article | "demolition permit Dubai", "can a tenant remove a partition" |
| **I-what** | Informational: definition or difference | What X is, or X vs Y | Article, or a section on the service page | "strip-out or demolition", "marble removal or polishing" |
| **N** | Navigational | This business | Home, contact | "Dubai Demolition Waste" |

**Mixed intent rule:** when the results mix T and I (for example partition removal, `04` §2), serve **T with the service page** and **I with one article**, and link them both ways. Never answer both intents fully on two pages.

## 2. Intent by page type

| Page type | Primary intent | Must contain (to match intent) | Must not do |
| --- | --- | --- | --- |
| Home `/` | N + C (head term) | What the business does, all services, the service area, how to contact, proof (once available) | Try to rank for every service term |
| `/services` | C | Every service with a one-line answer; the "Which service do I need?" chooser | Duplicate service-page detail |
| Service page | **T** | Answer-first definition, what's included, what to send, process, FAQs, contact | Long how-to or regulatory explainers (those go to articles) |
| Area page | **L** | What is built in the area and what that means for work there, services, contact | Repeat service content; list other areas as keywords |
| Article | **I-how / I-what / C** | A direct answer first, steps or comparison, official sources, then a link to the service | Hard-sell; target the service page's keyword |
| `/about` | N + trust | Who, how they work, service area, contact; credentials once supplied | Unverifiable claims |
| `/contact` | N + conversion | Phone, WhatsApp, form | Thin "SEO text" |

## 3. Topical clusters (pillar → spokes)

Each cluster has **one commercial pillar (the service page)**, informational spokes (articles), and local support (area pages via groups). The status of each URL is in `14`.

### Cluster A: Removal of finishes

```
Pillar (C/T): /services  (Removal group)
├── /services/floor-and-wall-tile-removal          (T)  ← I-7 tile over vs remove (PLANNED)
├── /services/marble-and-granite-removal           (T)  ← /blog/before-marble-and-granite-come-up (live)
│                                                        ← I-8 marble removal or polishing (PLANNED, merge-check)
└── /services/ceiling-and-false-ceiling-removal    (T)  ← /blog/taking-down-a-false-ceiling (live)
```

### Cluster B: Interior demolition and partitions

```
├── /services/wall-and-partition-demolition        (T)  ← I-1 partition removal permission (PLANNED, P1)
└── /services/interior-demolition-and-strip-out    (T)  ← /blog/strip-out-or-demolition (live)
                                                        ← I-6 lease-end strip-out (PLANNED)
```

### Cluster C: Structural demolition and permits

```
├── /services/partial-and-complete-building-demolition (T) ← /blog/partial-demolition (live)
│                                                          ← I-2 demolition permit process (PLANNED, P1)
│                                                          ← I-3 villa demolition steps (PLANNED)
└── /services/roof-demolition                       (T)    ← I-9 roof removal before an extension (PLANNED, P3)
```

### Cluster D: Construction waste (closed cluster: no new spokes)

```
└── /services/construction-waste-collection-transportation-disposal (T)
        ← /blog/planning-for-construction-waste (live; the ONLY waste article)
```

Owner rule: this cluster may be **deepened** (better content on the 2 existing URLs) but never **widened** (no new URLs).

### Cluster E: Hiring and planning (cross-cluster support)

```
Pillar: /  (home: "demolition company Dubai")
├── /blog/what-to-include-in-a-demolition-enquiry (live)  — C/I: what to send for a quote
├── I-4 how to choose a demolition contractor (PLANNED, P1) — C
└── I-5 demolition cost factors (PLANNED, P2, owner input) — C
```

### Cluster F: Local (area pages)

```
/areas (hub)
├── Old Dubai and the Creek (7)     → links mainly to Removal, Strip-out
├── City centre (4)                 → Strip-out, Ceiling, Partition (offices)
├── Marina and coast (7)            → Tile, Marble, Partition (apartments, villas)
├── Residential communities (10)    → Tile, Marble, Wall, Roof (villas, townhouses)
└── Industrial and logistics (5)    → Strip-out, Building, Waste
```

The service emphasis per group is a recommendation based on the property types described in each group's planning notes [V]. It is not measured demand.

### Additions on 2026-12-05 (30-day plan)

| Cluster | New spokes |
| --- | --- |
| A Removal of finishes | I-21 bathroom strip-out (tile pillar). I-8 merged into the live marble post |
| B Interior and partitions | I-10 load-bearing wall, I-11 residential move-out reinstatement (partition pillar); I-14 decoration works permit, I-20 kitchen and joinery removal (strip-out pillar) |
| C Structural and permits | I-13 villa modification permit, I-15 building quality and safety certificate, I-16 method statement, I-17 utility disconnection, I-18 demolish or renovate |
| D Construction waste | None (closed) |
| E Hiring and planning | I-12 apartment renovation approvals, I-19 preparing an occupied building |

## 4. Intent conflicts identified and resolved

| Potential conflict | Resolution |
| --- | --- |
| "villa demolition Dubai" (T) vs "villa demolition process" (I-how) | T goes to the building service page; the process goes to I-3. I-3 links to the service page with the anchor "villa and building demolition" |
| "demolition permit Dubai" (I-how) vs "villa demolition process" (I-how) | I-2 = the permit system in general (who applies, which authority, documents). I-3 = the end-to-end villa job, and it **links to I-2** for permit detail rather than repeating it |
| "strip-out or demolition" (live) vs "lease-end strip-out" (I-6) | Live post = the definition and difference. I-6 = the handback scenario (shell and core, reinstatement). No shared primary keyword |
| "before marble and granite come up" (live) vs "marble removal or polishing" (I-8) | Check before writing I-8: if the decision content fits in the live post, **expand the live post instead** and do not publish I-8 (`14` marks it "merge candidate") |
| "taking down a false ceiling" (live) vs the ceiling service page | Service page = hire intent. Post = planning considerations. The post must not target "false ceiling removal Dubai" |
| "construction waste" queries vs "how to choose a contractor" (I-4) | I-4 may mention that waste must be carried by licensed transporters [O-1] as one checklist item, but must not target waste keywords |
| "partition permission" (I-1) vs "apartment renovation approval" (I-12) vs "decoration works permit" (I-14) | I-1 = partitions specifically; I-12 = all works in jointly owned residential buildings; I-14 = DM decoration permit for commercial units. Each links to the others |
| "reinstatement" (I-6) vs move-out (I-11) | I-6 = commercial lease end; I-11 = residential tenants, using "restore to original condition" wording |
| "DEWA demolition NOC" | Owned by I-2; I-17 covers practical isolation and must not target it |
| "demolition company Dubai" (home) vs "demolition services Dubai" (`/services`) | Home = company/contractor wording (C+N). `/services` = services wording (a list). Titles and H1s must reflect this split (`08`) |

## 5. How to classify a new keyword (decision path)

```
Is it a service we don't offer or a forbidden waste/debris topic? ── yes → Excluded (05 §6)
        │ no
Does it name an area? ── yes → area page for that area (if one exists), otherwise nothing
        │ no
Does the searcher want to hire now? ── yes → that service's page (secondary keyword)
        │ no
Is it a how/what/vs question? ── yes → is an existing article on the same intent? ── yes → add to that article
        │                                         │ no
        │                                         └→ new registry row (14) with one primary keyword
        │ no
Comparing providers or costs? → home / I-4 / I-5
```

Every new keyword is recorded in `08` before any writing starts.
