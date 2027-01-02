# 17 · Publishing QA log

_One entry per release, newest first. Each entry records the `13` §3 pre-publish checklist, the `13` §8 scorecard and the post-publish actions still open. Add an entry whenever an article is published or materially updated._

---

## 2027-01-02 · I-63, I-64 and I-65 (new, below the pass mark)

| ID | URL | Image (existing file reused) |
| --- | --- | --- |
| I-63 | `/blog/epoxy-resin-floor-coating-removal` | `/media/services-header.jpg` (also I-6, I-37, I-62) |
| I-64 | `/blog/fire-damaged-building-demolition-dubai` | `/media/svc-waste.jpg` (also I-5) |
| I-65 | `/blog/clinic-medical-unit-strip-out-dubai` | `/media/svc-stripout.jpg` (also I-10, I-24, I-48) |

### Owner decision

Owner's standing choice (2026-12-26) to publish three articles per request below the pass mark, within confirmed services. I-64 states no emergency-demolition procedure (none sourced). I-65 leaves clinical waste, medical gases and lead-lined rooms to the operator and specialists, claims none of that work for the business, and states no health-authority requirement (none sourced). Published inside the 30-day source window (closes 2027-01-04).

### Pre-publish checklist (`13` §3)

| Check | I-63 | I-64 | I-65 | Note |
| --- | --- | --- | --- | --- |
| Primary keyword unique, recorded in `08` and `14` first | ✓ | ✓ | ✓ | |
| Regulatory statements sourced | ✓ | ✓ | ✓ | |
| No banned words; British spelling; phone only, no email | ✓ | ✓ | ✓ | "laboratory" flagged by the script's pattern; correct British spelling |
| Waste rule; asbestos and structural wording | ✓ | ✓ | ✓ | |
| "In short" answer of 2–4 sentences | 3 | 3 | 3 | |
| Paragraphs of 4 sentences or fewer | ✓ | ✓ | ✓ | One I-64 paragraph split in QA |
| Title ≤ 60; description 120–160 | 53 / 159 | 44 / 158 | 47 / 160 | |
| At least 3 contextual inbound links | 3 | 3 | 3 | I-63 from I-34, I-37, I-47; I-64 from I-3, I-18, I-53; I-65 from I-6, I-19, I-59 |
| Typecheck, lint, build | ✓ | ✓ | ✓ | 128 static pages |
| Smoke test (all 117 sitemap URLs, clean server) | ✓ | ✓ | ✓ | 0 issues, 0 broken internal links |
| Mobile at 390 px | ✓ | ✓ | ✓ | No overflow, image loads, no console errors |

### Scorecard (`13` §8)

| # | Criterion | I-63 | I-64 | I-65 |
| --- | --- | --- | --- | --- |
| 1 | Accuracy and sourcing | 1 | 2 | 2 |
| 2 | No invented business claims | 2 | 2 | 2 |
| 3 | Unique intent | 1 | 1 | 1 |
| 4 | Answer-first and citable | 2 | 2 | 2 |
| 5 | First-hand experience | 0 | 0 | 0 |
| 6 | Structure and readability | 2 | 2 | 2 |
| 7 | Internal links and CTA | 2 | 2 | 2 |
| | **Total** | **10** | **11** | **11** |

Watch list (`13` §7) now 25 pages: add I-63 vs I-37 and the strip-out service; I-64 vs I-53 and I-43; I-65 vs I-6 and I-59.

### Post-publish actions (owner)

- [ ] Confirm the 3 URLs return 200 on the live site
- [ ] `npm run indexnow -- https://dubaidemolitionwaste.com/blog/epoxy-resin-floor-coating-removal https://dubaidemolitionwaste.com/blog/fire-damaged-building-demolition-dubai https://dubaidemolitionwaste.com/blog/clinic-medical-unit-strip-out-dubai`
- [ ] Search Console → URL Inspection → Request indexing, for each URL
- [ ] **By 2027-01-04:** re-read the level A sources and update `03` (see 2027-01-01 entry)

---

## 2027-01-01 · I-60, I-61 and I-62 (new, below the pass mark)

| ID | URL | Image (existing file reused) |
| --- | --- | --- |
| I-60 | `/blog/combining-two-apartments-dubai` | `/media/svc-partition.jpg` (also I-1, I-36, I-44) |
| I-61 | `/blog/large-format-porcelain-tile-removal` | `/media/svc-granite.jpg` (also I-7, I-27) |
| I-62 | `/blog/school-nursery-strip-out-holidays` | `/media/services-header.jpg` (also I-6, I-37) |

### Owner decision

Owner's standing choice (2026-12-26) to publish three articles per request below the pass mark, within confirmed services. I-60 states no DLD procedure for merging titles; it tells owners to ask DLD and the developer. I-62 is a sector variant (watch list) and states no education-authority requirement (none sourced).

### Consistency fix

I-56 (mosaic) said a large tile "comes off in one piece"; corrected to "in a few big pieces" to match I-61.

### Source re-check deadline

`13` §3 requires every regulatory statement to link a level A source re-checked within 30 days. The level A sources (O-5, O-16, O-17, O-19, O-20, O-23) were read on 2026-12-05, so that window closes on **2027-01-04**. This environment cannot reach dlp.dubai.gov.ae or dda.gov.ae. Before any further regulatory article, or as part of the 3-month refresh (`13` §6), the sources need to be re-read by hand and `03` updated.

### Pre-publish checklist (`13` §3)

| Check | I-60 | I-61 | I-62 | Note |
| --- | --- | --- | --- | --- |
| Primary keyword unique, recorded in `08` and `14` first | ✓ | ✓ | ✓ | |
| Regulatory statements sourced; "checked" shows December 2026 (the actual reading) | ✓ | ✓ | ✓ | |
| No banned words; British spelling; phone only, no email | ✓ | ✓ | ✓ | |
| Waste rule; asbestos and structural wording | ✓ | ✓ | ✓ | |
| "In short" answer of 2–4 sentences | 3 | 3 | 3 | |
| Paragraphs of 4 sentences or fewer | ✓ | ✓ | ✓ | |
| Title ≤ 60; description 120–160 | 56 / 158 | 51 / 154 | 55 / 160 | I-61 description shortened in QA (was 162) |
| At least 3 contextual inbound links | 3 | 3 | 3 | I-60 from I-10, I-12, I-48; I-61 from I-7, I-28, I-56; I-62 from I-19, I-22, I-38 |
| Typecheck, lint, build | ✓ | ✓ | ✓ | 125 static pages |
| Smoke test (all 114 sitemap URLs, clean server) | ✓ | ✓ | ✓ | 0 issues, 0 broken internal links |
| Mobile at 390 px | ✓ | ✓ | ✓ | No overflow, image loads, no console errors |

### Scorecard (`13` §8)

| # | Criterion | I-60 | I-61 | I-62 |
| --- | --- | --- | --- | --- |
| 1 | Accuracy and sourcing | 2 | 1 | 2 |
| 2 | No invented business claims | 2 | 2 | 2 |
| 3 | Unique intent | 2 | 1 | 1 |
| 4 | Answer-first and citable | 2 | 2 | 2 |
| 5 | First-hand experience | 0 | 0 | 0 |
| 6 | Structure and readability | 2 | 2 | 2 |
| 7 | Internal links and CTA | 2 | 2 | 2 |
| | **Total** | **12** | **10** | **11** |

I-60 reaches the pass mark (a distinct question with level A sourcing). Watch list (`13` §7) now 22 pages: add I-61 vs I-7 and the tile service; I-62 vs I-19 and I-59.

### Post-publish actions (owner)

- [ ] Confirm the 3 URLs return 200 on the live site
- [ ] `npm run indexnow -- https://dubaidemolitionwaste.com/blog/combining-two-apartments-dubai https://dubaidemolitionwaste.com/blog/large-format-porcelain-tile-removal https://dubaidemolitionwaste.com/blog/school-nursery-strip-out-holidays`
- [ ] Search Console → URL Inspection → Request indexing, for each URL
- [ ] **By 2027-01-04:** re-read the level A sources (Dubai Legislation Portal, DDA) and update `03`

---

## 2026-12-31 · I-57, I-58 and I-59 (new, below the pass mark)

| ID | URL | Image (existing file reused) |
| --- | --- | --- |
| I-57 | `/blog/timber-metal-pvc-panel-ceiling-removal` | `/media/svc-ceiling.jpg` (also I-14, I-17, I-41) |
| I-58 | `/blog/concrete-canopy-carport-roof-removal` | `/media/svc-building.jpg` (also I-2, I-22, I-43) |
| I-59 | `/blog/hotel-room-strip-out-dubai` | `/media/blog-stripout.jpg` (also E-2, I-33) |

### Owner decision

Owner's standing choice (2026-12-26) to publish three articles per request below the pass mark, within confirmed services (ceiling finishes; partial removal of a roof structure; strip-outs). I-59 is a sector variant of the occupied-building and strip-out guides: the kind of page the plan warns can drift towards doorway content, so it is on the watch list. It states no tourism-authority requirement (none sourced).

### Pre-publish checklist (`13` §3)

| Check | I-57 | I-58 | I-59 | Note |
| --- | --- | --- | --- | --- |
| Primary keyword unique, recorded in `08` and `14` first | ✓ | ✓ | ✓ | |
| Regulatory statements sourced | ✓ | ✓ | ✓ | |
| No banned words; British spelling; phone only, no email | ✓ | ✓ | ✓ | |
| Waste rule; asbestos and structural wording | ✓ | ✓ | ✓ | |
| "In short" answer of 2–4 sentences | 3 | 3 | 3 | |
| Paragraphs of 4 sentences or fewer | ✓ | ✓ | ✓ | |
| Title ≤ 60; description 120–160 | 45 / 156 | 42 / 155 | 52 / 159 | |
| At least 3 contextual inbound links | 3 | 3 | 3 | I-57 from E-6, I-26, I-45; I-58 from I-9, I-49, I-50; I-59 from I-6, I-19, I-37 |
| Typecheck, lint, build | ✓ | ✓ | ✓ | 122 static pages |
| Smoke test (all 111 sitemap URLs, clean server) | ✓ | ✓ | ✓ | 0 issues, 0 broken internal links |
| Mobile at 390 px | ✓ | ✓ | ✓ | No overflow, image loads, no console errors |

### Scorecard (`13` §8)

| # | Criterion | I-57 | I-58 | I-59 |
| --- | --- | --- | --- | --- |
| 1 | Accuracy and sourcing | 2 | 2 | 2 |
| 2 | No invented business claims | 2 | 2 | 2 |
| 3 | Unique intent | 1 | 1 | 1 |
| 4 | Answer-first and citable | 2 | 2 | 2 |
| 5 | First-hand experience | 0 | 0 | 0 |
| 6 | Structure and readability | 2 | 2 | 2 |
| 7 | Internal links and CTA | 2 | 2 | 2 |
| | **Total** | **11** | **11** | **11** |

Watch list (`13` §7) now 20 pages: add I-57 vs the ceiling service; I-58 vs I-9 and the roof service; I-59 vs I-19 and the strip-out service.

### Post-publish actions (owner)

- [ ] Confirm the 3 URLs return 200 on the live site
- [ ] `npm run indexnow -- https://dubaidemolitionwaste.com/blog/timber-metal-pvc-panel-ceiling-removal https://dubaidemolitionwaste.com/blog/concrete-canopy-carport-roof-removal https://dubaidemolitionwaste.com/blog/hotel-room-strip-out-dubai`
- [ ] Search Console → URL Inspection → Request indexing, for each URL

---

## 2026-12-30 · I-54, I-55 and I-56 (new, below the pass mark)

| ID | URL | Image (existing file reused) |
| --- | --- | --- |
| I-54 | `/blog/demolishing-building-with-basement-dubai` | `/media/about-wide.jpg` (also I-3) |
| I-55 | `/blog/double-height-ceiling-removal` | `/media/about-portrait.jpg` (also I-19, I-35) |
| I-56 | `/blog/mosaic-tile-removal` | `/media/svc-tile.jpg` (also I-12, I-21) |

### Owner decision

Owner's standing choice (2026-12-26) to publish three articles per request below the pass mark, within confirmed services. I-54 defers every engineering point (retaining-wall support, backfill, groundwater) to the engineer and states no technical values; I-55 names access types only, with no claim about the team's equipment.

### Pre-publish checklist (`13` §3)

| Check | I-54 | I-55 | I-56 | Note |
| --- | --- | --- | --- | --- |
| Primary keyword unique, recorded in `08` and `14` first | ✓ | ✓ | ✓ | |
| Regulatory statements sourced | ✓ | ✓ | ✓ | |
| No banned words; British spelling; phone only, no email | ✓ | ✓ | ✓ | |
| Waste rule; asbestos and structural wording | ✓ | ✓ | ✓ | |
| "In short" answer of 2–4 sentences | 4 | 3 | 4 | |
| Paragraphs of 4 sentences or fewer | ✓ | ✓ | ✓ | |
| Title ≤ 60; description 120–160 | 47 / 154 | 55 / 157 | 35 / 157 | |
| At least 3 contextual inbound links | 3 | 3 | 3 | I-54 from E-5, I-16, I-43; I-55 from E-6, I-24, I-51; I-56 from I-7, I-21, I-28 |
| Typecheck, lint, build | ✓ | ✓ | ✓ | 119 static pages |
| Smoke test (all 108 sitemap URLs, clean server) | ✓ | ✓ | ✓ | 0 issues, 0 broken internal links |
| Mobile at 390 px | ✓ | ✓ | ✓ | No overflow, image loads, no console errors |

### Scorecard (`13` §8)

| # | Criterion | I-54 | I-55 | I-56 |
| --- | --- | --- | --- | --- |
| 1 | Accuracy and sourcing | 2 | 2 | 1 |
| 2 | No invented business claims | 2 | 2 | 2 |
| 3 | Unique intent | 1 | 1 | 1 |
| 4 | Answer-first and citable | 2 | 2 | 2 |
| 5 | First-hand experience | 0 | 0 | 0 |
| 6 | Structure and readability | 2 | 2 | 2 |
| 7 | Internal links and CTA | 2 | 2 | 2 |
| | **Total** | **11** | **11** | **10** |

Watch list (`13` §7) now 17 pages: add I-54 vs I-43; I-55 vs the ceiling service and E-6; I-56 vs I-7 and the tile service. Note: the E-5 paragraph "Opening a roof for an extension? See…" (added by another session) runs to five short sentences; left as is.

### Post-publish actions (owner)

- [ ] Confirm the 3 URLs return 200 on the live site
- [ ] `npm run indexnow -- https://dubaidemolitionwaste.com/blog/demolishing-building-with-basement-dubai https://dubaidemolitionwaste.com/blog/double-height-ceiling-removal https://dubaidemolitionwaste.com/blog/mosaic-tile-removal`
- [ ] Search Console → URL Inspection → Request indexing, for each URL

---

## 2026-12-29 · I-51, I-52 and I-53 (new, below the pass mark)

| ID | URL | Image (existing file reused) |
| --- | --- | --- |
| I-51 | `/blog/decorative-gypsum-ceiling-cornice-removal` | `/media/hero-poster.jpg` (also I-15, I-38) |
| I-52 | `/blog/wall-panelling-feature-wall-removal` | `/media/contact.jpg` (also I-18, I-39) |
| I-53 | `/blog/strip-out-after-fire-damage` | `/media/blog-waste.jpg` (also E-4) |

### Owner decision

Owner's standing choice (2026-12-26) to publish three articles per request below the pass mark. Topics within confirmed services: gypsum ceilings (ceiling service), internal finishes and joinery (strip-out service). I-53 gives no Civil Defence or insurance procedure; it says to wait until the fire service or building management declares the space safe and to involve the insurer before removal.

### Pre-publish checklist (`13` §3)

| Check | I-51 | I-52 | I-53 | Note |
| --- | --- | --- | --- | --- |
| Primary keyword unique, recorded in `08` and `14` first | ✓ | ✓ | ✓ | |
| Regulatory statements sourced | ✓ | ✓ | ✓ | |
| No banned words; British spelling; phone only, no email | ✓ | ✓ | ✓ | |
| Waste rule; asbestos and structural wording | ✓ | ✓ | ✓ | |
| "In short" answer of 2–4 sentences | 3 | 3 | 3 | |
| Paragraphs of 4 sentences or fewer | ✓ | ✓ | ✓ | |
| Title ≤ 60; description 120–160 | 48 / 154 | 55 / 154 | 44 / 159 | |
| At least 3 contextual inbound links | 3 | 3 | 3 | I-51 from E-6, I-41, I-45; I-52 from I-6, I-11, I-20; I-53 from I-26, I-29, I-38 |
| Typecheck, lint, build | ✓ | ✓ | ✓ | 116 static pages |
| Smoke test (all 105 sitemap URLs, clean server) | ✓ | ✓ | ✓ | 0 issues, 0 broken internal links |
| Mobile at 390 px | ✓ | ✓ | ✓ | No overflow, image loads, no console errors |

### Scorecard (`13` §8)

| # | Criterion | I-51 | I-52 | I-53 |
| --- | --- | --- | --- | --- |
| 1 | Accuracy and sourcing | 2 | 2 | 1 |
| 2 | No invented business claims | 2 | 2 | 2 |
| 3 | Unique intent | 1 | 1 | 2 |
| 4 | Answer-first and citable | 2 | 2 | 2 |
| 5 | First-hand experience | 0 | 0 | 0 |
| 6 | Structure and readability | 2 | 2 | 2 |
| 7 | Internal links and CTA | 2 | 2 | 2 |
| | **Total** | **11** | **11** | **11** |

I-53 is a distinct intent but mostly practical safety guidance with little legal sourcing. Watch list (`13` §7) now 14 pages: add I-51 vs the ceiling service and I-41; I-52 vs the strip-out service.

### Post-publish actions (owner)

- [ ] Confirm the 3 URLs return 200 on the live site
- [ ] `npm run indexnow -- https://dubaidemolitionwaste.com/blog/decorative-gypsum-ceiling-cornice-removal https://dubaidemolitionwaste.com/blog/wall-panelling-feature-wall-removal https://dubaidemolitionwaste.com/blog/strip-out-after-fire-damage`
- [ ] Search Console → URL Inspection → Request indexing, for each URL

---

## 2026-12-28 · I-48, I-49 and I-50 (new, below the pass mark)

| ID | URL | Image (existing file reused) |
| --- | --- | --- |
| I-48 | `/blog/open-plan-kitchen-wall-removal-dubai` | `/media/svc-stripout.jpg` (also I-10, I-24) |
| I-49 | `/blog/pitched-villa-roof-removal-dubai` | `/media/svc-roof.jpg` (also I-9, I-13, I-42): shows a flat roof, alt text describes it accurately |
| I-50 | `/blog/villa-outbuilding-demolition-planning` | `/media/blog-partial.jpg` (also E-5, I-25) |

### Owner decision

Same request as 2026-12-26, when the owner chose "three articles anyway" over pausing; treated as a standing choice. Topics within confirmed services, avoiding the service secondaries "knock down wall apartment", "roof demolition Dubai" and "extension or annex demolition".

### Pre-publish checklist (`13` §3)

| Check | I-48 | I-49 | I-50 | Note |
| --- | --- | --- | --- | --- |
| Primary keyword unique, recorded in `08` and `14` first | ✓ | ✓ | ✓ | |
| Regulatory statements sourced | ✓ | ✓ | ✓ | I-49 cites no Code of Safety detail (O-6 still unread) |
| No banned words; British spelling; phone only, no email | ✓ | ✓ | ✓ | |
| Waste rule; asbestos and structural wording | ✓ | ✓ | ✓ | I-48 leaves gas questions to building management and approved gas technicians |
| "In short" answer of 2–4 sentences | 3 | 3 | 3 | |
| Paragraphs of 4 sentences or fewer | ✓ | ✓ | ✓ | One I-50 paragraph split in QA |
| Title ≤ 60; description 120–160 | 48 / 155 | 54 / 155 | 45 / 154 | |
| At least 3 contextual inbound links | 3 | 3 | 3 | I-48 from I-10, I-20, I-33; I-49 from I-9, I-32, I-42; I-50 from E-5, I-3, I-30 |
| Typecheck, lint, build | ✓ | ✓ | ✓ | 113 static pages |
| Smoke test (all 102 sitemap URLs, clean server) | ✓ | ✓ | ✓ | 0 issues, 0 broken internal links |
| Mobile at 390 px | ✓ | ✓ | ✓ | No overflow, image loads, no console errors |

### Scorecard (`13` §8)

| # | Criterion | I-48 | I-49 | I-50 |
| --- | --- | --- | --- | --- |
| 1 | Accuracy and sourcing | 2 | 2 | 2 |
| 2 | No invented business claims | 2 | 2 | 2 |
| 3 | Unique intent | 1 | 1 | 1 |
| 4 | Answer-first and citable | 2 | 2 | 2 |
| 5 | First-hand experience | 0 | 0 | 0 |
| 6 | Structure and readability | 2 | 2 | 2 |
| 7 | Internal links and CTA | 2 | 2 | 2 |
| | **Total** | **11** | **11** | **11** |

Watch list (`13` §7) now 12 pages: add I-48 vs the wall service and I-1/I-10; I-49 vs the roof service and I-32; I-50 vs the building service and I-30.

### Post-publish actions (owner)

- [ ] Confirm the 3 URLs return 200 on the live site
- [ ] `npm run indexnow -- https://dubaidemolitionwaste.com/blog/open-plan-kitchen-wall-removal-dubai https://dubaidemolitionwaste.com/blog/pitched-villa-roof-removal-dubai https://dubaidemolitionwaste.com/blog/villa-outbuilding-demolition-planning`
- [ ] Search Console → URL Inspection → Request indexing, for each URL

---

## 2026-12-26 · I-45, I-46 and I-47 (new, below the pass mark)

| ID | URL | Image (existing file reused) |
| --- | --- | --- |
| I-45 | `/blog/tile-and-grid-ceiling-removal-planning` | `/media/blog-ceiling.jpg` (also E-6, I-26) |
| I-46 | `/blog/skirting-and-threshold-removal` | `/media/home-removal.jpg` (also I-11, I-23) |
| I-47 | `/blog/industrial-building-demolition-planning-dubai` | `/media/home-demolition.jpg` (also I-4, I-20, I-34) |

### Owner decision

All planned work was complete (articles, service-page fixes, main-page fixes). The owner was offered "pause (recommended)" or "three articles anyway", described as about 10/14, near-duplicates and below the publish rule, and chose three articles anyway. Topics stay within confirmed service inclusions (tile-and-grid ceilings; skirting tiles and thresholds; building demolition), and avoid the service-page secondaries "suspended ceiling removal", "grid ceiling removal office" and "warehouse demolition".

### Pre-publish checklist (`13` §3)

| Check | I-45 | I-46 | I-47 | Note |
| --- | --- | --- | --- | --- |
| Primary keyword unique, recorded in `08` and `14` first | ✓ | ✓ | ✓ | |
| Regulatory statements sourced | ✓ | ✓ | ✓ | |
| No banned words; British spelling; phone only, no email | ✓ | ✓ | ✓ | |
| Waste rule; asbestos wording | ✓ | ✓ | ✓ | |
| "In short" answer of 2–4 sentences | 3 | 3 | 2 | |
| Paragraphs of 4 sentences or fewer | ✓ | ✓ | ✓ | One I-47 paragraph tightened in QA (duplicate reference removed) |
| Title ≤ 60; description 120–160 | 48 / 157 | 46 / 160 | 58 / 155 | |
| At least 3 contextual inbound links | 3 | 3 | 3 | I-45 from E-6, I-24, I-41; I-46 from I-7, E-3, I-31; I-47 from I-16, I-34, I-43 |
| Typecheck, lint, build | ✓ | ✓ | ✓ | 110 static pages |
| Smoke test (all 99 sitemap URLs, clean server) | ✓ | ✓ | ✓ | 0 issues, 0 broken internal links |
| Mobile at 390 px | ✓ | ✓ | ✓ | No overflow, image loads, no console errors |

### Scorecard (`13` §8)

| # | Criterion | I-45 | I-46 | I-47 |
| --- | --- | --- | --- | --- |
| 1 | Accuracy and sourcing | 2 | 1 | 2 |
| 2 | No invented business claims | 2 | 2 | 2 |
| 3 | Unique intent | 1 | 1 | 1 |
| 4 | Answer-first and citable | 2 | 2 | 2 |
| 5 | First-hand experience | 0 | 0 | 0 |
| 6 | Structure and readability | 2 | 2 | 2 |
| 7 | Internal links and CTA | 2 | 2 | 2 |
| | **Total** | **11** | **10** | **11** |

### Watch list (`13` §7), now 9 pages

I-34 vs I-6; I-35 vs strip-out service; I-36 vs wall service; I-37 vs strip-out service; I-43 vs I-3 and building service; I-44 vs wall service; **I-45 vs ceiling service and E-6; I-46 vs I-7; I-47 vs I-34, I-43 and building service.** Check Search Console at week 4–8; sharpen or merge (with a 301) where two URLs share the same queries.

### Post-publish actions (owner)

- [ ] Confirm the 3 URLs return 200 on the live site
- [ ] `npm run indexnow -- https://dubaidemolitionwaste.com/blog/tile-and-grid-ceiling-removal-planning https://dubaidemolitionwaste.com/blog/skirting-and-threshold-removal https://dubaidemolitionwaste.com/blog/industrial-building-demolition-planning-dubai`
- [ ] Search Console → URL Inspection → Request indexing, for each URL

---

## 2026-12-25 · Main-page titles and H1s (`08` §5), no new articles

The owner was told no distinct article topics remain and offered the unfinished `08` §5 page fixes; the owner chose them.

| Page | Title | H1 | Description |
| --- | --- | --- | --- |
| `/` | "Demolition Company in Dubai: Removal, Demolition and Waste" (58) | "Demolition company in Dubai for removal, demolition and waste" | 164 → 160 |
| `/about` | "About Dubai Demolition Waste" (absolute, no duplicate brand) | "About Dubai Demolition Waste" | 163 → 159 |
| `/blog` | unchanged | "Demolition and removal guides for Dubai projects" | unchanged (127) |
| `/contact` | unchanged | "Contact us about a demolition or removal job" | unchanged (150) |

Design: the home and blog H1s moved from `h-xl` to `h-l` (the size service pages use) after a screenshot showed the home H1 at six lines on desktop, pushing the call buttons below the fold. After the change the call button sits at 705 px (1440 × 900) and 618 px (390 × 844).

### Checks

| Check | Result |
| --- | --- |
| Typecheck, lint, build | ✓ (107 static pages) |
| Smoke test (96 sitemap URLs) | 0 issues, 0 broken internal links, no duplicate titles or descriptions |
| Mobile at 390 px (`/`, `/about`, `/blog`, `/contact`) | No overflow, no console errors. The contact image is hidden on mobile by design (`m-hide`) |
| Desktop screenshots (`/`, `/blog`) | Checked |

**Test-environment note:** a leftover `next-server` process from an earlier check was still serving an old build and briefly showed a duplicated About title. Clean-up now kills `next-server` as well as `next start` before each smoke test.

### Post-publish actions (owner)

- [ ] `npm run indexnow` (home, about, blog and contact changed)
- [ ] Search Console → URL Inspection → Request indexing for `/`
- [ ] Around 2027-02-19: compare `/` impressions and CTR before and after the title change; revert if no gain (`08` §5)

---

## 2026-12-24 (second release) · I-42, I-43 and I-44 (new, below the pass mark)

| ID | URL | Image (existing file reused) |
| --- | --- | --- |
| I-42 | `/blog/adding-a-floor-to-a-villa-roof-works-dubai` | `/media/svc-roof.jpg` (also I-9, I-13) |
| I-43 | `/blog/building-demolition-process-dubai` | `/media/svc-building.jpg` (also I-2, I-22) |
| I-44 | `/blog/gypsum-partition-removal-planning` | `/media/svc-partition.jpg` (also I-1, I-36) |

### Owner decision

After the service-page fixes the same day, the owner asked for "the three articles": the three candidates offered earlier (extra floor, multi-storey building demolition, gypsum partitions), each described as about 10/14 and overlapping live pages. Written within confirmed services (roof demolition "ahead of an extra storey"; building demolition; gypsum and drywall partitions). They appear automatically in the service pages' "Related guides" lists.

### Pre-publish checklist (`13` §3)

| Check | I-42 | I-43 | I-44 | Note |
| --- | --- | --- | --- | --- |
| Primary keyword unique, recorded in `08` and `14` first | ✓ | ✓ | ✓ | I-43 and I-44 avoid service keywords |
| Regulatory statements sourced | ✓ | ✓ | ✓ | |
| No banned words; British spelling; phone only, no email | ✓ | ✓ | ✓ | |
| Waste rule; asbestos and structural wording | ✓ | ✓ | ✓ | |
| "In short" answer of 2–4 sentences | 4 | 2 | 3 | |
| Paragraphs of 4 sentences or fewer | ✓ | ✓ | ✓ | One I-43 paragraph merged in QA |
| Title ≤ 60; description 120–160 | 50 / 159 | 50 / 159 | 43 / 158 | |
| At least 3 contextual inbound links | 3 | 3 | 3 | I-42 from I-9, I-18, I-32; I-43 from I-2, I-3, I-25; I-44 from I-1, I-31, I-39 |
| Typecheck, lint, build | ✓ | ✓ | ✓ | 107 static pages |
| Smoke test (all 96 sitemap URLs) | ✓ | ✓ | ✓ | 0 issues, 0 broken internal links |
| Mobile at 390 px | ✓ | ✓ | ✓ | No overflow, image loads, no console errors |

### Scorecard (`13` §8)

| # | Criterion | I-42 | I-43 | I-44 |
| --- | --- | --- | --- | --- |
| 1 | Accuracy and sourcing | 2 | 2 | 2 |
| 2 | No invented business claims | 2 | 2 | 2 |
| 3 | Unique intent | 1 | 1 | 1 |
| 4 | Answer-first and citable | 2 | 2 | 2 |
| 5 | First-hand experience | 0 | 0 | 0 |
| 6 | Structure and readability | 2 | 2 | 2 |
| 7 | Internal links and CTA | 2 | 2 | 2 |
| | **Total** | **11** | **11** | **11** |

All three are below the pass mark on unique intent. Watch I-43 against I-3 and the building demolition service page, and I-44 against the wall service page (`13` §7).

### Post-publish actions (owner)

- [ ] Confirm the 3 URLs return 200 on the live site
- [ ] `npm run indexnow -- https://dubaidemolitionwaste.com/blog/adding-a-floor-to-a-villa-roof-works-dubai https://dubaidemolitionwaste.com/blog/building-demolition-process-dubai https://dubaidemolitionwaste.com/blog/gypsum-partition-removal-planning`
- [ ] Search Console → URL Inspection → Request indexing, for each URL

---

## 2026-12-24 · Service-page fixes (`07` §1.3), no new articles

The owner was told that every topic tied to the services is covered and that further articles would score about 10/14, below the publish rule. Offered the `30-DAY-SEO-CONTENT-PLAN.md` §6 rule for spare slots (service-page improvements), the owner chose the service-page fixes.

### Changes

| Area | Change |
| --- | --- |
| Template | FAQ answers (`components/Blocks.tsx`) and service body text render `[text](link)` via `Inline`; new "Related guides" list on every service page (main service first, newest first, max 8); optional `h1` field on services |
| Tiles | Disambiguation (removal only); FAQ "Can new tiles go over the old ones?" → I-7; building-approval FAQ → I-12 |
| Marble | Disambiguation (polishing not offered) → E-3; FAQ on stairs and walls → I-23; summary lengthened (description 115 → 156) |
| Ceilings | Disambiguation (removal only) → E-6; services FAQ → I-41; FAQ on water damage → I-26 |
| Roof | Approval FAQ rewritten from O-5 (permit needed; no fees or timings) → I-2, I-9 |
| Walls | Load-bearing FAQ → I-10; approval FAQ rewritten → I-1 |
| Strip-out | Handback paragraph → I-6, I-35, E-2; summary lengthened (117 → 157) |
| Building | Permit paragraph → I-2, I-3; permit FAQ corrected (DDA: contractor applies, O-2); asbestos safety FAQ (O-1 wording); summary lengthened (104 → 141) |
| Waste | H1 shortened to "Construction waste collection and disposal in Dubai" (`08` §5); licensed-carrier paragraph (O-1, no business permit claim) → E-4 |

### Checks

| Check | Result |
| --- | --- |
| Typecheck, lint, build | ✓ (104 static pages) |
| Smoke test (93 sitemap URLs) | 0 issues, 0 broken internal links, no duplicate titles or descriptions |
| Service pages | No raw link markup in HTML; each links to 5–10 articles; descriptions 125–157 characters |
| Mobile at 390 px (tiles, waste, strip-out) | No overflow, image loads, no console errors |
| Desktop render of "Related guides" | Checked on the marble page |
| Banned claims | None added; no new statement about the business's licences, permits or methods |

### Post-publish actions (owner)

- [ ] `npm run indexnow` (all sitemap URLs: the 8 service pages changed)
- [ ] Search Console → URL Inspection → Request indexing for the 8 service pages
- [ ] Drift check on the service pages: H1 change on the waste page is intended; titles and canonicals unchanged
- [ ] Owner inputs listed in `07` §1.3 status note

---

## 2026-12-23 · I-39, I-40 and I-41 (new)

| ID | URL | Image (existing file reused) |
| --- | --- | --- |
| I-39 | `/blog/non-structural-block-wall-removal` | `/media/contact.jpg` (also I-18) |
| I-40 | `/blog/staying-at-home-during-renovation-removal-work` | `/media/blog-enquiry.jpg` (also E-1) |
| I-41 | `/blog/gypsum-bulkhead-cove-ceiling-removal` | `/media/svc-ceiling.jpg` (also I-14, I-17) |

### How these topics were chosen

The owner again asked for three articles. Candidates were limited to work the service pages list as included (non-structural block walls; gypsum board ceilings; strip-outs) and checked against all 43 live articles. Partial tile removal was dropped because I-28 already covers it. These three are the thinnest yet:

- **I-39:** overlaps I-1 (permission), I-10 (structure), I-31 (making good) and I-33 (openings) at the edges; its own content is the block-specific work (weight, dust, ties, debris volume, top-down removal).
- **I-40:** the household's view; I-19 covers neighbours and common areas, I-32 owns "living in a villa during roof replacement".
- **I-41:** what bulkheads and coves hide (AC units, drains, drivers) and the trades involved; E-6, I-24 and I-26 cover other ceiling scenarios.

### Pre-publish checklist (`13` §3)

| Check | I-39 | I-40 | I-41 | Note |
| --- | --- | --- | --- | --- |
| Primary keyword unique, recorded in `08` and `14` first | ✓ | ✓ | ✓ | |
| Regulatory statements sourced | ✓ | ✓ | ✓ | |
| No banned words; British spelling; phone only, no email | ✓ | ✓ | ✓ | |
| Waste rule; asbestos and structural wording | ✓ | ✓ | ✓ | |
| "In short" answer of 2–4 sentences | 3 | 4 | 3 | |
| Paragraphs of 4 sentences or fewer | ✓ | ✓ | ✓ | |
| Title ≤ 60; description 120–160 | 50 / 155 | 49 / 156 | 58 / 158 | |
| At least 3 contextual inbound links | 3 | 3 | 3 | I-39 from I-10, I-31, I-33; I-40 from I-19, I-29, I-32; I-41 from E-6, I-24, I-26 |
| Typecheck, lint, build | ✓ | ✓ | ✓ | 104 static pages |
| Smoke test (all 93 sitemap URLs) | ✓ | ✓ | ✓ | 0 issues, 0 broken internal links |
| Mobile at 390 px | ✓ | ✓ | ✓ | No overflow, image loads, no console errors |

### Scorecard (`13` §8)

| # | Criterion | I-39 | I-40 | I-41 |
| --- | --- | --- | --- | --- |
| 1 | Accuracy and sourcing | 2 | 1 | 2 |
| 2 | No invented business claims | 2 | 2 | 2 |
| 3 | Unique intent | 1 | 1 | 1 |
| 4 | Answer-first and citable | 2 | 2 | 2 |
| 5 | First-hand experience | 0 | 0 | 0 |
| 6 | Structure and readability | 2 | 2 | 2 |
| 7 | Internal links and CTA | 2 | 2 | 2 |
| | **Total** | **11** | **10** | **11** |

All three are below the pass mark (12), mainly on unique intent; I-40 is also mostly practical know-how. Published at the owner's request.

### Content pool

Every included item on the service pages now has at least one article, and the remaining ideas either repeat live articles or need services the owner has not confirmed. Further articles of this kind are likely to dilute the site rather than add to it. Recommended instead: the `07` §1.3 service-page fixes (no service page links to any of the 46 articles yet), owner photos and experience for the articles below 12, and new topics from Search Console queries.

### Post-publish actions (owner)

- [ ] Confirm the 3 URLs return 200 on the live site
- [ ] `npm run indexnow -- https://dubaidemolitionwaste.com/blog/non-structural-block-wall-removal https://dubaidemolitionwaste.com/blog/staying-at-home-during-renovation-removal-work https://dubaidemolitionwaste.com/blog/gypsum-bulkhead-cove-ceiling-removal`
- [ ] Search Console → URL Inspection → Request indexing, for each URL

---

## 2026-12-22 · I-36, I-37 and I-38 (new)

| ID | URL | Image (existing file reused) |
| --- | --- | --- |
| I-36 | `/blog/glass-office-partition-removal` | `/media/svc-partition.jpg` (also I-1) |
| I-37 | `/blog/office-carpet-vinyl-flooring-removal` | `/media/services-header.jpg` (also I-6) |
| I-38 | `/blog/strip-out-handover-to-fit-out` | `/media/hero-poster.jpg` (also I-15) |

### How these topics were chosen

The owner again asked for three articles after being told that no remaining topic passes the plan's checks without overlap (2026-12-21), and had chosen "three articles anyway" then. Topics were limited to work the service pages already list as included, so no unconfirmed service is implied:

- **I-36:** the wall service lists "glazed and system office partitions". Overrides the 2026-12-05 decision that partition-type content belongs on the service page; the comparison article stays rejected. Targets the planning question, not "glass partition removal" (service secondary).
- **I-37:** the strip-out service lists flooring. Overrides the 2026-12-05 recommendation to cover carpet and vinyl as a service-page section. Raised access floors are mentioned only as something to keep or treat separately: not confirmed as a service.
- **I-38:** a new question (handover from the strip-out to the fit-out contractor), distinct from I-6 (handback to a landlord).

### Pre-publish checklist (`13` §3)

| Check | I-36 | I-37 | I-38 | Note |
| --- | --- | --- | --- | --- |
| Primary keyword unique, recorded in `08` and `14` first | ✓ | ✓ | ✓ | |
| Regulatory statements sourced | ✓ | ✓ | ✓ | I-37's flooring point uses C-7 as news context, as I-1 and E-6 do |
| No banned words; British spelling; phone only, no email | ✓ | ✓ | ✓ | |
| Waste rule; asbestos wording | ✓ | ✓ | ✓ | |
| "In short" answer of 2–4 sentences | 3 | 3 | 2 | |
| Paragraphs of 4 sentences or fewer | ✓ | ✓ | ✓ | One I-37 paragraph split in QA |
| Title ≤ 60; description 120–160 | 46 / 154 | 55 / 155 | 59 / 159 | |
| At least 3 contextual inbound links | 3 | 3 | 3 | I-36 from I-1, I-6, I-31; I-37 from I-5, I-6, I-31; I-38 from E-2, I-21, I-29 |
| Typecheck, lint, build | ✓ | ✓ | ✓ | 101 static pages |
| Smoke test (all 90 sitemap URLs) | ✓ | ✓ | ✓ | 0 issues, 0 broken internal links |
| Mobile at 390 px | ✓ | ✓ | ✓ | No overflow, image loads, no console errors |

### Scorecard (`13` §8)

| # | Criterion | I-36 | I-37 | I-38 |
| --- | --- | --- | --- | --- |
| 1 | Accuracy and sourcing | 2 | 2 | 2 |
| 2 | No invented business claims | 2 | 2 | 2 |
| 3 | Unique intent | 1 | 1 | 2 |
| 4 | Answer-first and citable | 2 | 2 | 2 |
| 5 | First-hand experience | 0 | 0 | 0 |
| 6 | Structure and readability | 2 | 2 | 2 |
| 7 | Internal links and CTA | 2 | 2 | 2 |
| | **Total** | **11** | **11** | **12** |

I-36 and I-37 score 1 on unique intent (close to the wall and strip-out service pages) and are below the pass mark; published at the owner's request.

### Post-publish actions (owner)

- [ ] Confirm the 3 URLs return 200 on the live site
- [ ] `npm run indexnow -- https://dubaidemolitionwaste.com/blog/glass-office-partition-removal https://dubaidemolitionwaste.com/blog/office-carpet-vinyl-flooring-removal https://dubaidemolitionwaste.com/blog/strip-out-handover-to-fit-out`
- [ ] Search Console → URL Inspection → Request indexing, for each URL
- [ ] Watch I-36 against the wall service page and I-37 against the strip-out service page for shared queries (`13` §7)
- [ ] Still recommended: the `07` §1.3 service-page fixes, including links from each service page to its articles (none yet)

---

## 2026-12-21 · I-33, I-34 and I-35 (new; two at the owner's override)

| ID | URL | Image (existing file reused) |
| --- | --- | --- |
| I-33 | `/blog/make-opening-in-wall-dubai` | `/media/blog-stripout.jpg` (also E-2) |
| I-34 | `/blog/warehouse-industrial-unit-strip-out-dubai` | `/media/home-demolition.jpg` (also I-4, I-20) |
| I-35 | `/blog/mall-shop-strip-out-dubai` | `/media/about-portrait.jpg` (also I-19) |

### Owner decision (2026-12-21)

The owner was told that only one distinct topic remained (I-33) and offered the `07` §1.3 service-page fixes instead (none of the 8 service pages links to any article). The owner chose **three articles anyway**, accepting the near-duplicate risk for:

- **I-34:** close to I-6 (office handback). Differentiated by industrial-specific content: AR 85/2019 covers industrial units, racking and mezzanines (described as specialist work: not confirmed as a service), process services, contaminated and hazardous waste.
- **I-35:** retail strip-out was rejected as an article on 2026-12-05 (`14` §4, now updated). Limited to mall shops and the mall operator's rules, with the AR 85/2019 Art. 4 mall exemption; does not target "shop strip out" or "restaurant strip out Dubai" (service secondaries).

**Watch in Search Console (week 4–8):** if I-34 and I-6, or I-35 and the strip-out service page, compete for the same queries, apply `13` §7 (sharpen, or merge the weaker into the stronger with a 301).

### Pre-publish checklist (`13` §3)

| Check | I-33 | I-34 | I-35 | Note |
| --- | --- | --- | --- | --- |
| Primary keyword unique, recorded in `08` and `14` first | ✓ | ✓ | ✓ | |
| Regulatory statements sourced | ✓ | ✓ | ✓ | I-34's "other authorities" line replaced with the sourced DDA fit-out permit |
| No banned words; British spelling; phone only, no email | ✓ | ✓ | ✓ | |
| Waste rule; asbestos and structural wording | ✓ | ✓ | ✓ | |
| "In short" answer of 2–4 sentences | 4 | 3 | 3 | |
| Paragraphs of 4 sentences or fewer | ✓ | ✓ | ✓ | |
| Title ≤ 60; description 120–160 | 57 / 159 | 48 / 160 | 44 / 158 | |
| At least 3 contextual inbound links | 3 | 3 | 3 | I-33 from I-10, I-13, I-31; I-34 from I-6, I-14, E-2; I-35 from I-6, I-14, I-19 |
| Typecheck, lint, build | ✓ | ✓ | ✓ | 98 static pages |
| Smoke test (all 87 sitemap URLs) | ✓ | ✓ | ✓ | 0 issues, 0 broken internal links |
| Mobile at 390 px | ✓ | ✓ | ✓ | No overflow, image loads, no console errors |

### Scorecard (`13` §8)

| # | Criterion | I-33 | I-34 | I-35 |
| --- | --- | --- | --- | --- |
| 1 | Accuracy and sourcing | 2 | 2 | 2 |
| 2 | No invented business claims | 2 | 2 | 2 |
| 3 | Unique intent | 2 | 1 | 1 |
| 4 | Answer-first and citable | 2 | 2 | 2 |
| 5 | First-hand experience | 0 | 0 | 0 |
| 6 | Structure and readability | 2 | 2 | 2 |
| 7 | Internal links and CTA | 2 | 2 | 2 |
| | **Total** | **12** | **11** | **11** |

I-34 and I-35 score 1 on unique intent (partial overlap with I-6 and the strip-out service page) and so fall below the pass mark; published on the owner's instruction.

### Post-publish actions (owner)

- [ ] Confirm the 3 URLs return 200 on the live site
- [ ] `npm run indexnow -- https://dubaidemolitionwaste.com/blog/make-opening-in-wall-dubai https://dubaidemolitionwaste.com/blog/warehouse-industrial-unit-strip-out-dubai https://dubaidemolitionwaste.com/blog/mall-shop-strip-out-dubai`
- [ ] Search Console → URL Inspection → Request indexing, for each URL
- [ ] Confirm whether racking and mezzanine dismantling is offered (I-34)
- [ ] Recommended next: the `07` §1.3 service-page fixes, including links from each service page to its articles

---

## 2026-12-19 · I-31 and I-32 (new service-focused topics)

| ID | URL | Image (existing file reused) |
| --- | --- | --- |
| I-31 | `/blog/making-good-after-partition-removal` | `/media/svc-partition.jpg` (viewed; shows partition lines on floor and ceiling) |
| I-32 | `/blog/replace-damaged-concrete-roof-dubai` | `/media/svc-roof.jpg` (viewed; also I-9, I-13) |

### How these topics were chosen

All earlier rows are published, so two topics were added for the roof and partition services. Keywords were checked against `08` and `14`, including the rejected list.

- **I-31 (partitions):** the repairs after removal. I-1 covers permission, I-10 covers structure, I-11 covers tenants moving out; each only mentions making good in a sentence.
- **I-32 (roofs):** a failing roof on a building that stays. I-9 covers opening a sound roof for an extension.

### Sources

- DDA demolition permit page (O-2) re-read 2026-12-19: requester, structural demolition scope and documents match the articles.
- dlp.dubai.gov.ae timed out on 2026-12-19 (direct download and web fetcher). O-5, O-16 and O-17 rely on the `03` readings of 2026-12-05, within the 30-day rule. O-1 also relies on its 2026-12-05 reading.

### Pre-publish checklist (`13` §3)

| Check | I-31 | I-32 | Note |
| --- | --- | --- | --- |
| Primary keyword unique, recorded in `08` and `14` | ✓ | ✓ | |
| Regulatory statements sourced | ✓ | ✓ | See Sources above |
| Banned words, British spelling, no email; paragraphs ≤ 4 sentences | ✓ | ✓ | Scripted check |
| Waste rule; asbestos and structural wording | ✓ | ✓ | |
| "In short" answer sentences | 3 | 3 | |
| Title / description length | 45 / 153 | 56 / 154 | |
| Contextual inbound links | 3 | 3 | I-31 from I-1, I-10, I-11; I-32 from I-9, I-18, E-5 |
| Typecheck, lint, build | ✓ | ✓ | 95 static pages |
| Smoke test (84 sitemap URLs) | ✓ | ✓ | 0 issues, 0 broken internal links |
| Mobile at 390 px | ✓ | ✓ | No overflow, image loads, no console errors |
| Plugin scripts (`15` §3) | — | — | Plugin scripts not found on this machine |

### Scorecard (`13` §8)

| # | Criterion | I-31 | I-32 |
| --- | --- | --- | --- |
| 1 | Accuracy and sourcing | 1 | 2 |
| 2 | No invented business claims | 2 | 2 |
| 3 | Unique intent | 2 | 2 |
| 4 | Answer-first and citable | 2 | 2 |
| 5 | First-hand experience | 0 | 0 |
| 6 | Structure and readability | 2 | 2 |
| 7 | Internal links and CTA | 2 | 2 |
| | **Total** (pass ≥ 12) | **11** | **12** |

I-31 is below the pass mark because it is mostly practical know-how. Published at the owner's request; real before and after photos or the team's own practice would raise it.

### Post-publish actions (owner)

- [ ] `npm run indexnow -- https://dubaidemolitionwaste.com/blog/making-good-after-partition-removal https://dubaidemolitionwaste.com/blog/replace-damaged-concrete-roof-dubai`
- [ ] Search Console → URL Inspection → Request indexing, for each URL
- [ ] Re-check I-32 by 2027-03-19 (3-month cycle for regulatory articles)

### Follow-up on 2026-12-18 (I-28 to I-30)

The mobile check was not run or recorded that day. Run on 2026-12-19: all 3 pass at 390 px. All 3 URLs return 200 on the live site.

---

## 2026-12-18 · I-28, I-29 and I-30 (new service-focused topics)

| ID | URL | Image (existing file reused) |
| --- | --- | --- |
| I-28 | `/blog/hollow-loose-floor-tiles-removal` | `/media/blog-marble.jpg` (also E-3) |
| I-29 | `/blog/villa-strip-out-before-renovation` | `/media/blog-stripout.jpg` (also E-2) |
| I-30 | `/blog/remove-unauthorised-extension-dubai` | `/media/blog-partial.jpg` (also E-5, I-25) |

No new or outside images: all three reuse files already in `/media`, at the owner's request.

### How these topics were chosen

The owner asked for the next three articles, following the docs. Every planned row was already published, so three new topics tied to existing services were added to `08` and `14` before writing, each checked against existing primaries, secondaries and the rejected list (`14` §4).

- **I-28 (tiles):** a repair problem (hollow, loose or tenting tiles), distinct from I-7 (tile-over decision), I-21 (bathrooms) and I-27 (outdoor).
- **I-29 (strip-out):** residential whole-villa scope; I-6 is commercial lease-end, E-2 defines the terms, I-18 is the rebuild decision.
- **I-30 (building demolition):** removing works built without approval; I-13 covers getting approval beforehand and only mentions penalties. Does not target the service secondary "extension or annex demolition". Fine amounts in Local Order 3/1999 Art. 28 deliberately not quoted.

### Pre-publish checklist (`13` §3)

| Check | I-28 | I-29 | I-30 | Note |
| --- | --- | --- | --- | --- |
| Primary keyword unique, recorded in `08` and `14` first | ✓ | ✓ | ✓ | |
| Regulatory statements sourced | ✓ | ✓ | ✓ | From `03` summaries (O-5, O-17, O-2 level A; O-3 level B used only for a general mention). Official sites not re-fetched from the build environment |
| No banned words; British spelling; phone only, no email | ✓ | ✓ | ✓ | Scripted check |
| Waste rule; asbestos wording (`11` §7) | ✓ | ✓ | ✓ | Waste only linked; I-29 uses the standard asbestos paragraph |
| Structural safety wording | ✓ | ✓ | ✓ | Engineer first; no DIY |
| "In short" answer of 2–4 sentences | 3 | 3 | 3 | |
| Paragraphs of 4 sentences or fewer | ✓ | ✓ | ✓ | Scripted check |
| Title ≤ 60; description 120–160 | 54 / 138 | 54 / 156 | 57 / 152 | Brand suffix drops automatically |
| At least 3 contextual inbound links | 3 | 3 | 3 | I-28 from I-7, I-21, I-27; I-29 from E-2, I-18, I-20; I-30 from I-2, I-13, E-5 |
| Typecheck, lint, build | ✓ | ✓ | ✓ | |
| Smoke test (all 82 sitemap URLs) | ✓ | ✓ | ✓ | 0 issues, 0 broken internal links, no duplicate titles or descriptions |

### Scorecard (`13` §8)

| # | Criterion | I-28 | I-29 | I-30 |
| --- | --- | --- | --- | --- |
| 1 | Accuracy and sourcing | 1 | 2 | 2 |
| 2 | No invented business claims | 2 | 2 | 2 |
| 3 | Unique intent | 2 | 2 | 2 |
| 4 | Answer-first and citable | 2 | 2 | 2 |
| 5 | First-hand experience | 0 | 0 | 0 |
| 6 | Structure and readability | 2 | 2 | 2 |
| 7 | Internal links and CTA | 2 | 2 | 2 |
| | **Total** | **11** | **12** | **12** |

I-28 scores 11: it is mostly practical know-how (causes of hollow tiles, tap test), with one legal point. Published at the owner's request; the owner's own repair-or-replace criteria or real job photos would raise it to 12 or more.

### Post-publish actions (owner)

- [ ] Confirm the 3 URLs return 200 on the live site
- [ ] `npm run indexnow -- https://dubaidemolitionwaste.com/blog/hollow-loose-floor-tiles-removal https://dubaidemolitionwaste.com/blog/villa-strip-out-before-renovation https://dubaidemolitionwaste.com/blog/remove-unauthorised-extension-dubai`
- [ ] Search Console → URL Inspection → Request indexing, for each URL
- [ ] Re-check I-30 by 2027-03-18 (3-month cycle for regulatory articles)

---

## 2026-12-17 · I-25, I-26 and I-27 (new service-focused topics)

| ID | URL | Image (existing file reused) |
| --- | --- | --- |
| I-25 | `/blog/evict-tenants-for-demolition-dubai` | `/media/blog-partial.jpg` (also E-5) |
| I-26 | `/blog/water-damaged-false-ceiling-removal` | `/media/blog-ceiling.jpg` (also E-6) |
| I-27 | `/blog/balcony-terrace-tile-removal` | `/media/svc-granite.jpg` (also I-7) |

### How these topics were chosen

The owner asked for three more, continuing "focus from the services". Each is a distinct informational question tied to an existing service, checked against `08` (no matching primary or secondary) and passing the `06` §5 decision path; rows were added to `08` and `14` before writing.

- **I-25 (building demolition):** for landlords; I-11 is for tenants moving out and I-15 only mentions tenants. Based on O-25 (Law 33/2008, level B) via secondary summaries; the article states the 12-month notice and the ground cautiously and recommends legal advice.
- **I-26 (ceilings):** reactive leak scenario, distinct from a planned refit (E-6) and a design choice (I-24).
- **I-27 (tiles):** outdoor waterproofing, drains, thresholds and height; distinct from I-7 (indoor decision) and I-21 (bathrooms).

### Pre-publish checklist (`13` §3)

| Check | I-25 | I-26 | I-27 | Note |
| --- | --- | --- | --- | --- |
| Primary keyword unique, recorded in `08` and `14` first | ✓ | ✓ | ✓ | |
| Regulatory statements sourced | ✓ | ✓ | ✓ | I-25 relies on level B for the Art. 25 detail |
| No banned words; British spelling; phone only, no email | ✓ | ✓ | ✓ | |
| Waste rule; asbestos wording | ✓ | ✓ | ✓ | |
| "In short" answer of 2–4 sentences | 3 | 3 | 3 | |
| Paragraphs of 4 sentences or fewer | ✓ | ✓ | ✓ | One I-3 paragraph merged after its new link |
| Title ≤ 60; description 120–160 | 55 / 148 | 53 / 148 | 48 / 151 | |
| At least 3 contextual inbound links | 3 | 3 | 3 | I-25 from I-3, I-15, I-18; I-26 from E-6, I-21, I-24; I-27 from I-7, I-21, I-22 |
| Typecheck, lint, build | ✓ | ✓ | ✓ | 90 static pages |
| Smoke test (all 79 sitemap URLs) | ✓ | ✓ | ✓ | 0 issues, 0 broken internal links |
| Mobile at 390 px | ✓ | ✓ | ✓ | No overflow, image loads, no console errors |

### Scorecard (`13` §8)

| # | Criterion | I-25 | I-26 | I-27 |
| --- | --- | --- | --- | --- |
| 1 | Accuracy and sourcing | 1 | 1 | 2 |
| 2 | No invented business claims | 2 | 2 | 2 |
| 3 | Unique intent | 2 | 2 | 2 |
| 4 | Answer-first and citable | 2 | 2 | 2 |
| 5 | First-hand experience | 0 | 0 | 0 |
| 6 | Structure and readability | 2 | 2 | 2 |
| 7 | Internal links and CTA | 2 | 2 | 2 |
| | **Total** | **11** | **11** | **12** |

I-25 and I-26 score 11, below the pass mark: I-25's key rule comes from secondary summaries of an official text not opened directly; I-26 is largely practical know-how with one legal point. Published at the owner's request. Reading O-25 directly (I-25) and adding real leak-job experience (I-26) would bring each to 12 or more.

### Post-publish actions (owner)

- [ ] Confirm the 3 URLs return 200 on the live site
- [ ] `npm run indexnow -- https://dubaidemolitionwaste.com/blog/evict-tenants-for-demolition-dubai https://dubaidemolitionwaste.com/blog/water-damaged-false-ceiling-removal https://dubaidemolitionwaste.com/blog/balcony-terrace-tile-removal`
- [ ] Search Console → URL Inspection → Request indexing, for each URL
- [ ] Read Law 33/2008 (O-25) directly and confirm the Art. 25 wording used in I-25
- [ ] Re-check I-25 by 2027-03-17 (3-month cycle for regulatory articles)

---

## 2026-12-16 · I-22, I-23 and I-24 (new topics after the plan)

| ID | URL | Image (existing file reused) |
| --- | --- | --- |
| I-22 | `/blog/midday-break-demolition-planning-dubai` | `/media/svc-building.jpg` (also I-2) |
| I-23 | `/blog/marble-stair-and-wall-cladding-removal` | `/media/home-removal.jpg` (also I-11) |
| I-24 | `/blog/false-ceiling-removal-exposed-ceiling` | `/media/svc-stripout.jpg` (also I-10) |

### How these topics were chosen

The 30-day plan was complete. The owner asked for three more articles and, offered parked topics (pool, boundary wall, mezzanine, racking), answered "focus from the services", and chose to publish the parked midday-break topic now.

- **I-22:** the parked midday-break topic (`14` §4), moved forward. Facts from O-21 (MoHRE guidance and 2026 news, level B); penalties attributed to Khaleej Times; the only legal fact is the 6-month permit validity (O-5 Art. 8). Re-check the dates each May.
- **I-23 and I-24:** new how-to questions on the two services with the fewest articles (marble and granite: 2; ceilings: 5), each passing the `06` §5 decision path (informational, no existing article on the same intent) and added to `08` and `14` first. I-23 does not target "marble stairs removal" (a service-page secondary); I-24 does not repeat E-6.
- General guidance only: no claims about the team's methods, timings or prices.

### Pre-publish checklist (`13` §3)

| Check | I-22 | I-23 | I-24 | Note |
| --- | --- | --- | --- | --- |
| Primary keyword unique, recorded in `08` and `14` before writing | ✓ | ✓ | ✓ | New rows added |
| Regulatory statements sourced | ✓ | ✓ | ✓ | I-22 relies on level B (MoHRE page via search, news) and says to check each year |
| No banned words; British spelling; phone only, no email | ✓ | ✓ | ✓ | |
| Waste rule; asbestos wording | ✓ | ✓ | ✓ | |
| "In short" answer of 2–4 sentences | 4 | 3 | 3 | |
| Paragraphs of 4 sentences or fewer | ✓ | ✓ | ✓ | |
| Title ≤ 60; description 120–160 | 52 / 150 | 51 / 147 | 52 / 149 | |
| At least 3 contextual inbound links | 3 | 3 | 3 | I-22 from I-3, I-5, I-9; I-23 from E-3, I-7, I-11; I-24 from E-6, I-6, I-17 |
| Typecheck, lint, build | ✓ | ✓ | ✓ | 87 static pages |
| Smoke test (all 76 sitemap URLs) | ✓ | ✓ | ✓ | 0 issues, 0 broken internal links |
| Mobile at 390 px | ✓ | ✓ | ✓ | No overflow, image loads, no console errors |

### Scorecard (`13` §8)

| # | Criterion | I-22 | I-23 | I-24 |
| --- | --- | --- | --- | --- |
| 1 | Accuracy and sourcing | 1 | 2 | 2 |
| 2 | No invented business claims | 2 | 2 | 2 |
| 3 | Unique intent | 2 | 2 | 2 |
| 4 | Answer-first and citable | 2 | 2 | 2 |
| 5 | First-hand experience | 0 | 0 | 0 |
| 6 | Structure and readability | 2 | 2 | 2 |
| 7 | Internal links and CTA | 2 | 2 | 2 |
| | **Total** | **11** | **12** | **12** |

I-22 scores 11: its sources are level B (MoHRE's page seen via search, plus news). Opening the MoHRE page directly would raise row 1 to 2.

### Post-publish actions (owner)

- [ ] Confirm the 3 URLs return 200 on the live site
- [ ] `npm run indexnow -- https://dubaidemolitionwaste.com/blog/midday-break-demolition-planning-dubai https://dubaidemolitionwaste.com/blog/marble-stair-and-wall-cladding-removal https://dubaidemolitionwaste.com/blog/false-ceiling-removal-exposed-ceiling`
- [ ] Search Console → URL Inspection → Request indexing, for each URL
- [ ] May 2027: update I-22 with the 2027 midday break dates
- [ ] Optional: real stair, cladding or exposed-ceiling jobs and photos

### Remaining topic pool

After this release, articles linked per service: strip-out 20, building demolition 16, waste 14, walls 12, tiles 9, roof 7, ceilings 6, marble 3. No further topic passes the decision path without new evidence: the next articles should come from Search Console queries (`30-DAY-SEO-CONTENT-PLAN.md` §6) or from services the owner confirms (pool, boundary wall, mezzanine, racking).

---

## 2026-12-15 · I-20, I-9 and I-17 (new): plan complete

| ID | URL | Image (existing file reused) |
| --- | --- | --- |
| I-20 | `/blog/kitchen-and-joinery-removal-before-refit` | `/media/home-demolition.jpg` (also I-4) |
| I-9 | `/blog/roof-removal-for-extension-dubai` | `/media/svc-roof.jpg` (also I-13) |
| I-17 | `/blog/disconnect-utilities-before-demolition-dubai` | `/media/svc-ceiling.jpg` (also I-14) |

Every file in `/media` is now in use, so these three reuse the closest-fitting images. New owner photos (new file names, `11` §8) would replace them.

### Owner decisions (2026-12-15)

- **I-20:** the owner confirmed that kitchen and built-in joinery dismantling is offered (recorded in `03` §5). The article says we dismantle kitchens and joinery, but makes no claim about who disconnects gas, water or power: those are described as licensed trades' work.
- **I-9 and I-17:** the owner chose to publish as general guidance, waiving the source gates (O-6 Code of Safety, O-4 DEWA page, neither reachable from the build environment) and the required owner input.
  - I-9 names DM's Code of Safety but quotes nothing from it; it gives no developer-specific (O-22) guidance.
  - I-17 links DEWA's page and says its process is not summarised; it states no DEWA procedure, fees or timings and does not target "DEWA demolition NOC" (I-2 keeps it). The only DEWA fact is the one already published in I-2 (a DEWA NOC is listed by DDA for mechanical demolition).

### Pre-publish checklist (`13` §3)

| Check | I-20 | I-9 | I-17 | Note |
| --- | --- | --- | --- | --- |
| Unique primary keyword, matches `08` and `14` | ✓ | ✓ | ✓ | I-20 does not target granite removal; I-9 not roof demolition (service) |
| Regulatory statements link a level A source | ✓ | ✓ | ✓ | DEWA (O-4, level B) linked as "read the current page" only |
| No banned words; British spelling; phone only, no email | ✓ | ✓ | ✓ | |
| Waste rule | ✓ | ✓ | ✓ | |
| "In short" answer of 2–4 sentences | 4 | 3 | 3 | |
| Paragraphs of 4 sentences or fewer | ✓ | ✓ | ✓ | |
| Title ≤ 60; description 120–160 | 54 / 156 | 49 / 155 | 50 / 150 | |
| At least 3 contextual inbound links | 3 | 3 | 5 | I-20 from I-6, I-11, I-12; I-9 from I-3, I-13, E-5; I-17 from I-2, I-3, I-16 (+ I-9, I-20) |
| Typecheck, lint, build | ✓ | ✓ | ✓ | 84 static pages |
| Smoke test (all 73 sitemap URLs) | ✓ | ✓ | ✓ | 0 issues, 0 broken internal links |
| Mobile at 390 px | ✓ | ✓ | ✓ | No overflow, image loads, no console errors |

### Scorecard (`13` §8)

| # | Criterion | I-20 | I-9 | I-17 |
| --- | --- | --- | --- | --- |
| 1 | Accuracy and sourcing | 1 | 2 | 2 |
| 2 | No invented business claims | 2 | 2 | 2 |
| 3 | Unique intent | 2 | 2 | 2 |
| 4 | Answer-first and citable | 2 | 2 | 2 |
| 5 | First-hand experience | 1 | 0 | 0 |
| 6 | Structure and readability | 2 | 2 | 2 |
| 7 | Internal links and CTA | 2 | 2 | 2 |
| | **Total** | **12** | **12** | **12** |

### Post-publish actions (owner)

- [ ] Confirm the 3 URLs return 200 on the live site
- [ ] `npm run indexnow -- https://dubaidemolitionwaste.com/blog/kitchen-and-joinery-removal-before-refit https://dubaidemolitionwaste.com/blog/roof-removal-for-extension-dubai https://dubaidemolitionwaste.com/blog/disconnect-utilities-before-demolition-dubai`
- [ ] Search Console → URL Inspection → Request indexing, for each URL
- [ ] Read O-6 (DM Code of Safety) and O-4 (DEWA demolishing NOC) by hand, then add verified detail to I-9, I-17 and I-16
- [ ] Owner input: real roof jobs (I-9); who arranges disconnections on your jobs (I-17); whether units are reused or donated (I-20)

### Plan status

**All 26 planned items are now published** (20 new articles, 6 rewrites). Per the plan (§6), further articles should come only from Search Console queries after about week 6, each passing the `06` §5 decision path and added to `08` and `14` first. Until then, the best use of time is adding owner experience to the general-guidance articles and the service-page improvements in `07` §1.3.

---

## 2026-12-14 · I-19, I-18 and I-5 (new, general guidance)

| ID | URL | Image (existing file reused) |
| --- | --- | --- |
| I-19 | `/blog/preparing-occupied-building-for-demolition-works` | `/media/about-portrait.jpg` |
| I-18 | `/blog/demolish-or-renovate-villa-dubai` | `/media/contact.jpg` |
| I-5 | `/blog/demolition-cost-factors-dubai` | `/media/svc-waste.jpg` |

Portrait images crop to the 1253 × 480 article band (`object-fit: cover`); checked at 1440 px.

### Rule waived

Written on the same terms as 2026-12-11 and 2026-12-12 at the owner's request: no claims about the team's own practice, scope, timings or prices.

- **I-19:** no working hours stated (gate); says no official city-wide rule was found and to get the building's hours in writing. Smoke detectors: "never cover or disable without building management's agreement".
- **I-18:** no first-hand claims; the planning position is "check with the authority and master developer", with no specifics.
- **I-5:** no prices and no fee amounts; links to DDA's published fees instead of quoting them.
- **I-20** still skipped (kitchen and joinery work not confirmed).

### Pre-publish checklist (`13` §3)

| Check | I-19 | I-18 | I-5 | Note |
| --- | --- | --- | --- | --- |
| Unique primary keyword, matches `08` and `14` | ✓ | ✓ | ✓ | I-18 does not target villa demolition (service) or I-3; I-5 does not target E-1 |
| Regulatory statements link a level A source | ✓ | ✓ | ✓ | |
| No banned words; British spelling; phone only, no email | ✓ | ✓ | ✓ | |
| Waste rule; asbestos wording | ✓ | ✓ | ✓ | |
| "In short" answer of 2–4 sentences | 3 | 3 | 3 | |
| Paragraphs of 4 sentences or fewer | ✓ | ✓ | ✓ | Also split pre-existing 5-sentence asbestos paragraphs in I-4 and shortened the I-3 intro after its new link |
| Title ≤ 60; description 120–160 | 51 / 149 | 55 / 153 | 49 / 155 | |
| At least 3 contextual inbound links | 4 | 3 | 3 | I-19 from I-12, I-21, I-6, I-5; I-18 from I-15, I-3, I-13; I-5 from E-1, I-4, I-18 |
| Typecheck, lint, build | ✓ | ✓ | ✓ | 81 static pages |
| Smoke test (all 70 sitemap URLs) | ✓ | ✓ | ✓ | 0 issues, 0 broken internal links |
| Mobile at 390 px | ✓ | ✓ | ✓ | No overflow, image loads, no console errors |

### Scorecard (`13` §8)

| # | Criterion | I-19 | I-18 | I-5 |
| --- | --- | --- | --- | --- |
| 1 | Accuracy and sourcing | 2 | 2 | 2 |
| 2 | No invented business claims | 2 | 2 | 2 |
| 3 | Unique intent | 2 | 2 | 2 |
| 4 | Answer-first and citable | 2 | 2 | 2 |
| 5 | First-hand experience | 0 | 0 | 0 |
| 6 | Structure and readability | 2 | 2 | 2 |
| 7 | Internal links and CTA | 2 | 2 | 2 |
| | **Total** | **12** | **12** | **12** |

### Post-publish actions (owner)

- [ ] Confirm the 3 URLs return 200 on the live site
- [ ] `npm run indexnow -- https://dubaidemolitionwaste.com/blog/preparing-occupied-building-for-demolition-works https://dubaidemolitionwaste.com/blog/demolish-or-renovate-villa-dubai https://dubaidemolitionwaste.com/blog/demolition-cost-factors-dubai`
- [ ] Search Console → URL Inspection → Request indexing, for each URL
- [ ] Owner input: real protection and dust-control practice (I-19); villa job experience (I-18); real cost drivers, and whether to publish any prices (I-5)

### Plan status after this release

All 26 planned slots are published or held. Held: **I-20** (confirm kitchen and joinery work is offered), **I-9** (real roof jobs; read O-6), **I-17** (who arranges disconnections; read O-4). No other verified topic exists (`30-DAY-SEO-CONTENT-PLAN.md` §7).

---

## 2026-12-12 · E-3 (rewritten), I-6 and I-21 (new), general guidance

| ID | URL | Image |
| --- | --- | --- |
| E-3 | `/blog/before-marble-and-granite-come-up` | unchanged (`/media/blog-marble.jpg`) |
| I-6 | `/blog/office-strip-out-lease-end-dubai` | `/media/services-header.jpg` (existing file reused) |
| I-21 | `/blog/bathroom-strip-out-before-renovation` | `/media/svc-tile.jpg` (existing file reused; also I-12's image) |

### Rule waived, and an item skipped

The owner again asked for the next three after being told that all remaining items need owner input, and after the 2026-12-11 note offering more general-guidance articles. These were written on the same terms as 2026-12-11: no claims about the team's own methods, scope, timings or prices.

- **E-3:** "Remove or polish" is general; it says restoration is specialist stone work and does not suggest the business offers polishing (marble polishing is a rejected topic, `14` §4: not offered).
- **I-6:** "shell and core", "Cat A" and "Cat B" are described as industry terms, not legal definitions; the lease decides.
- **I-21:** scope and order of work described generally; shared pipes as common parts (Law 6/2019 Art. 7).
- **I-20 skipped:** the plan says not to publish it unless the owner confirms kitchen and joinery dismantling is offered.

### Pre-publish checklist (`13` §3)

| Check | E-3 | I-6 | I-21 | Note |
| --- | --- | --- | --- | --- |
| Unique primary keyword, matches `08` and `14` | ✓ | ✓ | ✓ | I-6 commercial only (I-11 residential); I-21 does not target "bathroom tile removal" |
| Regulatory statements link a level A source | — | ✓ | ✓ | E-3 makes no regulatory claim |
| No banned words; British spelling; phone only, no email | ✓ | ✓ | ✓ | "Most office leases" softened to "often" |
| Waste rule | ✓ | ✓ | ✓ | Waste only with a link to the waste service |
| "In short" answer of 2–4 sentences | 2 | 3 | 3 | |
| Paragraphs of 4 sentences or fewer | ✓ | ✓ | ✓ | Also fixed one pre-existing 5-sentence paragraph in I-14 |
| Title ≤ 60; description 120–160 | 33 / 151 | 56 / 154 | 58 / 141 | |
| At least 3 contextual inbound links | 3 | 3 | 3 | E-3 from I-7, I-12, I-21; I-6 from I-11, I-14, E-2; I-21 from I-7, I-12, E-1 |
| Typecheck, lint, build | ✓ | ✓ | ✓ | 78 static pages |
| Smoke test (all 67 sitemap URLs) | ✓ | ✓ | ✓ | 0 issues, 0 broken internal links |
| Mobile at 390 px | ✓ | ✓ | ✓ | No overflow, image loads, no console errors |

### Scorecard (`13` §8)

| # | Criterion | E-3 | I-6 | I-21 |
| --- | --- | --- | --- | --- |
| 1 | Accuracy and sourcing | 1 | 2 | 2 |
| 2 | No invented business claims | 2 | 2 | 2 |
| 3 | Unique intent | 2 | 2 | 2 |
| 4 | Answer-first and citable | 2 | 2 | 2 |
| 5 | First-hand experience | 0 | 0 | 0 |
| 6 | Structure and readability | 2 | 2 | 2 |
| 7 | Internal links and CTA | 2 | 2 | 2 |
| | **Total** | **11** | **12** | **12** |

E-3 scores 11, below the pass mark: the restore-or-replace advice is general know-how with no source and no owner experience. Published on the owner's instruction; the owner's criteria would raise it to 13.

### Post-publish actions (owner)

- [ ] Confirm the 3 URLs return 200 on the live site
- [ ] `npm run indexnow -- https://dubaidemolitionwaste.com/blog/before-marble-and-granite-come-up https://dubaidemolitionwaste.com/blog/office-strip-out-lease-end-dubai https://dubaidemolitionwaste.com/blog/bathroom-strip-out-before-renovation`
- [ ] Search Console → URL Inspection → Request indexing, for each URL
- [ ] Owner input: when the team advises replacing marble (E-3); real handback jobs and typical scope (I-6); the bathroom scope and order of work the team uses (I-21)
- [ ] Confirm whether kitchen and joinery dismantling is offered (unblocks or retires I-20)

---

## 2026-12-11 · I-7, I-3 and I-15 (new, general guidance)

| ID | URL | Image (existing file reused) |
| --- | --- | --- |
| I-7 | `/blog/remove-tiles-or-tile-over` | `/media/svc-granite.jpg` |
| I-3 | `/blog/villa-demolition-process-dubai` | `/media/about-wide.jpg` |
| I-15 | `/blog/building-quality-safety-certificate-dubai` | `/media/hero-poster.jpg` |

### Rule waived by the owner

Every remaining item was blocked by required owner input or an unconfirmed source. On 2026-12-11 the owner chose to publish I-7, I-3 and I-15 as **general guidance**, waiving `14` §2 ("never publish without the input") for these three only. The conditions applied:

- No claims about the team's own methods, criteria, job steps, timings or prices.
- **I-7:** no official source applies; the article defers to the tile and adhesive makers' instructions and the installer's check of the surface.
- **I-3:** links to I-2 for permit detail instead of repeating it; the only duration quoted is DDA's published 5-working-day permit estimate (O-2).
- **I-15:** the Gazette publication date is still unconfirmed (searches on 2026-12-09 and 2026-12-11 found only secondary sources: one says "March 2026", another 26 Aug 2026 in force). The article states the 60-day rule (Art. 25) and the one-year compliance period (Art. 22) without naming a date, and says so. Grace-period, deposit and validity figures (Arts 13, 14) are not quoted.

**Follow-up:** when the owner supplies the inputs (tile criteria; real villa job steps and timing ranges) or the Gazette date is confirmed, update these articles and raise scorecard row 5.

### Pre-publish checklist (`13` §3)

| Check | I-7 | I-3 | I-15 | Note |
| --- | --- | --- | --- | --- |
| Unique primary keyword, matches `08` and `14` | ✓ | ✓ | ✓ | I-3 does not target "villa demolition Dubai" or "demolition permit Dubai" |
| Regulatory statements link a level A source | — | ✓ | ✓ | I-7 makes no regulatory claim |
| No banned words; British spelling; phone only, no email | ✓ | ✓ | ✓ | One "best" removed from I-7 in QA |
| Waste rule; asbestos wording | ✓ | ✓ | ✓ | Waste only with a link to the waste service; I-3 uses the standard asbestos wording |
| "In short" answer of 2–4 sentences | 3 | 2 | 3 | |
| Paragraphs of 4 sentences or fewer | ✓ | ✓ | ✓ | |
| Title ≤ 60; description 120–160 | 49 / 138 | 49 / 154 | 58 / 147 | |
| At least 3 contextual inbound links | 3 | 3 | 3 | I-7 from I-11, I-12, E-1; I-3 from I-2, I-13, I-16; I-15 from I-2, I-3, E-5 |
| Typecheck, lint, build | ✓ | ✓ | ✓ | 76 static pages |
| Smoke test (all 65 sitemap URLs) | ✓ | ✓ | ✓ | 0 issues, 0 broken internal links |
| Mobile at 390 px | ✓ | ✓ | ✓ | No overflow, image loads, no console errors |

### Scorecard (`13` §8)

| # | Criterion | I-7 | I-3 | I-15 |
| --- | --- | --- | --- | --- |
| 1 | Accuracy and sourcing | 1 | 2 | 2 |
| 2 | No invented business claims | 2 | 2 | 2 |
| 3 | Unique intent | 2 | 2 | 2 |
| 4 | Answer-first and citable | 2 | 2 | 2 |
| 5 | First-hand experience | 0 | 0 | 1 |
| 6 | Structure and readability | 2 | 2 | 2 |
| 7 | Internal links and CTA | 2 | 2 | 2 |
| | **Total** | **11** | **12** | **13** |

I-7 scores 11, below the pass mark of 12: it is general know-how with no official source and no owner experience. It was published on the owner's instruction; adding the team's real criteria would bring it to 13.

### Post-publish actions (owner)

- [ ] Confirm the 3 URLs return 200 on the live site
- [ ] `npm run indexnow -- https://dubaidemolitionwaste.com/blog/remove-tiles-or-tile-over https://dubaidemolitionwaste.com/blog/villa-demolition-process-dubai https://dubaidemolitionwaste.com/blog/building-quality-safety-certificate-dubai`
- [ ] Search Console → URL Inspection → Request indexing, for each URL
- [ ] Supply the tile criteria (I-7) and villa job steps and timing ranges (I-3)
- [ ] Confirm the Gazette date for Law No. 3 of 2026, then add the start date to I-15
- [ ] Re-check I-15 and I-3 by 2027-03-11 (3-month cycle for regulatory articles)

---

## 2026-12-10 · E-2, E-6 and E-1 (rewritten)

| ID | URL | Image |
| --- | --- | --- |
| E-2 | `/blog/strip-out-or-demolition` | unchanged (`/media/blog-stripout.jpg`) |
| E-6 | `/blog/taking-down-a-false-ceiling` | unchanged (`/media/blog-ceiling.jpg`) |
| E-1 | `/blog/what-to-include-in-a-demolition-enquiry` | unchanged (`/media/blog-enquiry.jpg`) |

All three keep their slugs, titles (the plan's H1) and `publishedAt` 2026-11-28; `updatedAt` is 2026-12-10.

### Why these three (swap rule, `14` §2)

Every remaining new article is still held (see the 2026-12-09 entry: owner input REQUIRED or an official source unread). Of the updates, E-3 (day 15) is held because the owner's criteria for replacing rather than restoring marble are REQUIRED. E-2 (day 13), E-6 (day 16) and E-1 (day 17) were ready.

### Pre-publish checklist (`13` §3)

| Check | E-2 | E-6 | E-1 | Note |
| --- | --- | --- | --- | --- |
| Primary keyword unchanged, matches `08` and `14` | ✓ | ✓ | ✓ | E-2 does not target lease-end strip-out (I-6); E-1 does not target cost factors (I-5) |
| Regulatory statements link a level A source | ✓ | ✓ | — | E-1 is experience-based and makes no regulatory claim; it links to the permit articles instead |
| Gates honoured | ✓ | ✓ | ✓ | E-6: no "Dubai" or "service" in the title; the gypsum vs grid section describes the ceiling types only, not the team's method (owner to confirm) |
| No banned words; British spelling; phone only, no email | ✓ | ✓ | ✓ | |
| Waste rule | ✓ | ✓ | ✓ | Waste mentioned only with a link to the waste service |
| "In short" answer of 2–4 sentences | 4 | 2 | 2 | |
| Paragraphs of 4 sentences or fewer | ✓ | ✓ | ✓ | |
| Title ≤ 60; description 120–160 | 54 / 144 | 42 / 150 | 39 / 145 | |
| At least 3 contextual inbound links | 3 | 3 | 12 | New links: I-16 and E-1 → E-2; E-2 and I-12 → E-6 |
| Typecheck, lint, build | ✓ | ✓ | ✓ | 73 static pages |
| Smoke test (all 62 sitemap URLs) | ✓ | ✓ | ✓ | 0 issues, 0 broken internal links |
| Mobile at 390 px | ✓ | ✓ | ✓ | No overflow, image loads, no console errors |
| `dateModified` 2026-12-10 in Article JSON-LD | ✓ | ✓ | ✓ | |

### Scorecard (`13` §8)

| # | Criterion | E-2 | E-6 | E-1 |
| --- | --- | --- | --- | --- |
| 1 | Accuracy and sourcing | 2 | 2 | 2 |
| 2 | No invented business claims | 2 | 2 | 2 |
| 3 | Unique intent | 2 | 2 | 2 |
| 4 | Answer-first and citable | 2 | 2 | 2 |
| 5 | First-hand experience | 1 | 1 | 1 |
| 6 | Structure and readability | 2 | 2 | 2 |
| 7 | Internal links and CTA | 2 | 2 | 2 |
| | **Total** | **13** | **13** | **13** |

### Post-publish actions (owner)

- [ ] Confirm the 3 URLs return 200 on the live site
- [ ] `npm run indexnow -- https://dubaidemolitionwaste.com/blog/strip-out-or-demolition https://dubaidemolitionwaste.com/blog/taking-down-a-false-ceiling https://dubaidemolitionwaste.com/blog/what-to-include-in-a-demolition-enquiry`
- [ ] Search Console → URL Inspection → Request indexing, for each URL
- [ ] Owner input: 1–2 real strip-out or demolition examples for E-2; how gypsum and grid ceilings are handled for E-6
- [ ] Owner input still blocking: E-3 (replace vs restore criteria), I-7, I-3 and the other owner-dependent items

---

## 2026-12-09 · I-16 (new), E-5 and E-4 (rewritten)

| ID | URL | Image |
| --- | --- | --- |
| I-16 | `/blog/demolition-method-statement-dubai` | `/media/home-waste.jpg` (existing file reused) |
| E-5 | `/blog/partial-demolition` | unchanged (`/media/blog-partial.jpg`) |
| E-4 | `/blog/planning-for-construction-waste` | unchanged (`/media/blog-waste.jpg`) |

E-5 and E-4 keep their slugs, titles (the plan's H1) and `publishedAt` 2026-11-28; `updatedAt` is 2026-12-09.

### Why these three (swap rule, `14` §2)

The next new items in the calendar could not be published today:

| Item | Reason held |
| --- | --- |
| I-15 building safety law | Gate: the Official Gazette date was not confirmed. A web search on 2026-12-09 found only conflicting secondary dates (one law firm says 26 Aug 2026), so the gate stays closed |
| I-7 tiles or tile over | Owner review REQUIRED (experience-based, no official source) |
| I-3 villa demolition process | Owner input REQUIRED (real job steps and timing ranges) |
| I-6, I-21, I-20, I-19, I-18, I-5 | Owner input REQUIRED |
| I-9, I-17 | Gated on reading O-6 and O-4 |

I-16 (day 11) and the outstanding updates E-5 (day 7) and E-4 (day 10) were the ready items.

### Pre-publish checklist (`13` §3)

| Check | I-16 | E-5 | E-4 | Note |
| --- | --- | --- | --- | --- |
| Unique primary keyword, matches `08` and `14` | ✓ | ✓ | ✓ | E-5 and E-4 answer the permit question in short and link to I-2 |
| Regulatory statements link a level A source | ✓ | ✓ | ✓ | From `03`/plan sources read 2026-12-05; DM services list (O-3, B) used only for the existence of the partial-demolition permit, as in I-2 |
| Gates honoured | ✓ | ✓ | ✓ | I-16: no Code of Safety (O-6) detail; no fee or timing quoted. E-4: no claim that the business holds waste permits ("what to expect from a licensed carrier"); AR 34/2026 not cited |
| No banned words; British spelling; phone only, no email | ✓ | ✓ | ✓ | Scripted check and smoke test |
| Waste rule | ✓ | ✓ | ✓ | Waste detail only in E-4 (an allowed URL); I-16 and E-5 link to it |
| Asbestos wording (`11` §7) | ✓ | — | ✓ | Stop, do not disturb, specialist survey and removal |
| "In short" answer of 2–4 sentences | 3 | 3 | 4 | |
| Paragraphs of 4 sentences or fewer | ✓ | ✓ | ✓ | |
| Title ≤ 60; description 120–160 | 52 / 151 | 49 / 141 | 50 / 151 | |
| At least 3 contextual inbound links | 4 | 4 | 3 | I-16 from I-2, I-4, I-13, E-5 |
| Typecheck, lint, build | ✓ | ✓ | ✓ | 73 static pages |
| Smoke test (all 62 sitemap URLs) | ✓ | ✓ | ✓ | 0 issues, 0 broken internal links |
| Mobile at 390 px | ✓ | ✓ | ✓ | No overflow, image loads, no console errors |
| `dateModified` in Article JSON-LD | — | ✓ | ✓ | The page shows only the publish date; the updated date is in the schema and sitemap |
| Plugin scripts | — | — | — | Not available in the build environment; run on the owner's machine |

### Scorecard (`13` §8)

| # | Criterion | I-16 | E-5 | E-4 |
| --- | --- | --- | --- | --- |
| 1 | Accuracy and sourcing | 2 | 2 | 2 |
| 2 | No invented business claims | 2 | 2 | 2 |
| 3 | Unique intent | 2 | 2 | 2 |
| 4 | Answer-first and citable | 2 | 2 | 2 |
| 5 | First-hand experience | 1 | 1 | 1 |
| 6 | Structure and readability | 2 | 2 | 2 |
| 7 | Internal links and CTA | 2 | 2 | 2 |
| | **Total** | **13** | **13** | **13** |

### Post-publish actions (owner)

- [ ] Confirm the 3 URLs return 200 on the live site
- [ ] `npm run indexnow -- https://dubaidemolitionwaste.com/blog/demolition-method-statement-dubai https://dubaidemolitionwaste.com/blog/partial-demolition https://dubaidemolitionwaste.com/blog/planning-for-construction-waste`
- [ ] Search Console → URL Inspection → Request indexing, for each URL
- [ ] `drift_compare.py` for `/blog/partial-demolition` (baseline 2026-12-05): the new description, body and `dateModified` are intended; title, canonical and H1 should be unchanged
- [ ] Owner input to unblock I-7, I-3 and the other owner-dependent items (see table above)
- [ ] Optional: the business's own method-statement headings for I-16; a real partial-demolition photo for E-5
- [ ] Re-check by 2027-03-09 (3-month cycle for regulatory articles)

---

## 2026-12-08 · I-13, I-10, I-11

| ID | URL | Image (existing file reused) |
| --- | --- | --- |
| I-13 | `/blog/villa-modification-permit-dubai` | `/media/svc-roof.jpg` |
| I-10 | `/blog/load-bearing-wall-dubai` | `/media/svc-stripout.jpg` |
| I-11 | `/blog/restore-rented-apartment-original-condition-dubai` | `/media/home-removal.jpg` |

Commits: `4d31ccb` (publish), followed by a QA fix commit the same day (answer length, sourcing of the DM paragraph, third inbound link for I-11 and I-13).

### Pre-publish checklist (`13` §3)

| Check | I-13 | I-10 | I-11 | Note |
| --- | --- | --- | --- | --- |
| Unique primary keyword, matches `08` and `14` | ✓ | ✓ | ✓ | |
| Regulatory statements link a level A source checked within 30 days | ✓ | ✓ | ✓ | From `03` summaries read 2026-12-05. Official sites could not be re-fetched from the build environment on 2026-12-08 |
| No unverified fee, price, timeline or credential | ✓ | ✓ | ✓ | Local Order 3/1999 maximum fine deliberately not quoted |
| No banned words or claims; British spelling | ✓ | ✓ | ✓ | Scripted check |
| Phone only, no email | ✓ | ✓ | ✓ | Smoke test |
| Waste rule respected | ✓ | ✓ | ✓ | Waste only mentioned with a link to the waste service |
| Safety wording (`11` §7) | ✓ | ✓ | ✓ | No DIY wall removal; engineer first |
| "In short" answer of 2–4 sentences | 4 | 4 | 3 | |
| Paragraphs of 4 sentences or fewer | ✓ | ✓ | ✓ | |
| Title ≤ 60 characters; description 120–160 | 59 / 141 | 56 / 148 | 53 / 152 | |
| Pillar link early and service link near the end | ✓ | ✓ | ✓ | |
| At least 3 contextual inbound links | 3 | 3 | 3 | From I-2, I-10, I-12 / I-1, I-12, I-13 / I-1, I-10, I-12 |
| Typecheck, lint, build | ✓ | ✓ | ✓ | 72 static pages |
| Smoke test (all 61 sitemap URLs) | ✓ | ✓ | ✓ | 0 issues, 0 broken internal links, no duplicate titles or descriptions |
| Mobile at 390 px | ✓ | ✓ | ✓ | No overflow, image loads, no console errors |
| Plugin scripts (`page_checks.py`, `content_quality.py`) | — | — | — | Not available in the build environment; run on the owner's machine (`15` §3) |

### Gates honoured

- **I-13:** Dubai Municipality's villa permit procedure was not read, so the article states no DM procedure details and links to DM's services page instead. Emaar guidance (O-22, level B, unverified) is not cited; developer NOCs are described in general terms.
- **I-10:** the owner has not confirmed how the business works with engineers, so the article makes no claim about the business's own process.
- **I-11:** residential only; does not target commercial reinstatement (I-6). No dispute body is named, because no source for it is recorded in `03`.

### Scorecard (`13` §8)

| # | Criterion | I-13 | I-10 | I-11 |
| --- | --- | --- | --- | --- |
| 1 | Accuracy and sourcing | 2 | 2 | 2 |
| 2 | No invented business claims | 2 | 2 | 2 |
| 3 | Unique intent | 2 | 2 | 2 |
| 4 | Answer-first and citable | 2 | 2 | 2 |
| 5 | First-hand experience | 1 | 1 | 1 |
| 6 | Structure and readability | 2 | 2 | 2 |
| 7 | Internal links and CTA | 2 | 2 | 2 |
| | **Total** (pass ≥ 12, no zeros in rows 1–3) | **13** | **13** | **13** |

Row 5 is the only gap. It moves to 2 when the owner adds real job examples or photos.

### Post-publish actions (owner)

- [ ] Confirm the 3 URLs return 200 on https://dubaidemolitionwaste.com
- [ ] `npm run indexnow -- https://dubaidemolitionwaste.com/blog/villa-modification-permit-dubai https://dubaidemolitionwaste.com/blog/load-bearing-wall-dubai https://dubaidemolitionwaste.com/blog/restore-rented-apartment-original-condition-dubai`
- [ ] Search Console → URL Inspection → Request indexing, for each of the 3 URLs
- [ ] Run `page_checks.py` and `content_quality.py` on the 3 pages (`15` §3)
- [ ] Day 3–7: check indexing in URL Inspection (`13` §5)
- [ ] Week 4: confirm the queries match each page's keyword row in `08`
- [ ] Owner input for I-10: how the business works with engineers when structure is in doubt
- [ ] Optional: real, anonymised examples or photos for all three (raises row 5)
- [ ] Re-check by 2027-03-08 (3-month cycle for regulatory articles, `13` §6)
