# 08 · Keyword map

_Created 2026-12-05. The single source of truth for which URL targets which keyword. Rule: **one primary keyword ↔ one URL**. A keyword not in this file is not targeted. A planned URL must also have a `PLANNED` row in `14-ARTICLE-REGISTRY.md`._

**Columns:**
- **Intent** codes come from `06` §1.
- **Priority** comes from `05` §2 (qualitative; no volumes measured).
- **Status:** `LIVE` means the page exists. `LIVE*` means it exists but a title or H1 change is recommended (see §5).

## 1. Core pages

| URL | Primary keyword | Secondary keywords | Intent | Priority | Status |
| --- | --- | --- | --- | --- | --- |
| `/` | demolition company Dubai | demolition contractors Dubai · demolition and waste services Dubai · Dubai Demolition Waste (brand) | C + N | P1 | LIVE* |
| `/services` | demolition services Dubai | demolition and removal services Dubai · removal services Dubai · which demolition service do I need | C | P1 | LIVE* |
| `/areas` | demolition services across Dubai areas | areas we cover Dubai demolition | L (hub) | P3 | LIVE |
| `/about` | about Dubai Demolition Waste | (brand) | N | P3 | LIVE* |
| `/blog` | demolition and removal guides Dubai | demolition advice Dubai | I (hub) | P3 | LIVE* |
| `/contact` | contact Dubai Demolition Waste | demolition quote Dubai · call demolition contractor Dubai | N + T | P2 | LIVE* |

## 2. Service pages (commercial, one per service)

| URL | Primary keyword | Secondary keywords | Intent | Priority | Status |
| --- | --- | --- | --- | --- | --- |
| `/services/floor-and-wall-tile-removal` | tile removal Dubai | floor tile removal Dubai · wall tile removal Dubai · tile removal service · bathroom tile removal · kitchen tile removal · remove old tiles apartment | T | P1 | LIVE |
| `/services/marble-and-granite-removal` | marble removal Dubai | marble floor removal Dubai · granite removal Dubai · remove marble flooring villa · marble stairs removal · natural stone removal | T | P1 | LIVE |
| `/services/ceiling-and-false-ceiling-removal` | false ceiling removal Dubai | ceiling removal Dubai · gypsum ceiling removal · suspended ceiling removal · grid ceiling removal office | T | P1 | LIVE |
| `/services/wall-and-partition-demolition` | partition removal Dubai | partition wall removal Dubai · gypsum partition removal · wall demolition Dubai · knock down wall apartment · glass partition removal · drywall removal | T | P1 | LIVE |
| `/services/interior-demolition-and-strip-out` | strip out contractor Dubai | interior demolition Dubai · office strip out Dubai · shop strip out · restaurant strip out Dubai · interior strip out services · soft strip | T | P1 | LIVE |
| `/services/roof-demolition` | roof demolition Dubai | roof removal Dubai · roof slab demolition · villa roof demolition · partial roof demolition | T | P2 | LIVE |
| `/services/partial-and-complete-building-demolition` | building demolition Dubai | villa demolition Dubai · partial demolition Dubai · house demolition Dubai · extension or annex demolition · warehouse demolition | T | P1 | LIVE* |
| `/services/construction-waste-collection-transportation-disposal` | construction waste collection Dubai | construction waste disposal Dubai · demolition waste removal Dubai · C&D waste transport Dubai · debris removal after demolition | T | P1 | LIVE* |

**Waste lock:** every waste or debris keyword maps to the waste service page above. The only exception is planning-intent questions, which map to `/blog/planning-for-construction-waste` (§3). No other URL may target waste keywords.

## 3. Articles: existing (live)

| URL | Primary keyword | Secondary / questions | Intent | Supports (pillar) | Status |
| --- | --- | --- | --- | --- | --- |
| `/blog/what-to-include-in-a-demolition-enquiry` | what to include in a demolition quote request | demolition quote details · what to send a demolition contractor | C / I-how | `/contact`, all services | LIVE |
| `/blog/strip-out-or-demolition` | strip-out vs demolition | difference between strip-out and demolition · is a strip-out demolition | I-what | `/services/interior-demolition-and-strip-out` | LIVE |
| `/blog/before-marble-and-granite-come-up` | planning marble and granite removal | what to decide before removing marble · replacing marble floors Dubai · marble removal or polishing · replace or restore a marble floor | I-how | `/services/marble-and-granite-removal` | LIVE |
| `/blog/planning-for-construction-waste` | planning construction waste before demolition | who handles demolition waste · construction waste plan | I-how | `/services/construction-waste-collection-transportation-disposal` | LIVE (the only waste article) |
| `/blog/partial-demolition` | partial demolition planning | demolishing part of a building · what stays in partial demolition | I-how | `/services/partial-and-complete-building-demolition` | LIVE |
| `/blog/taking-down-a-false-ceiling` | taking down a false ceiling during a refit | removing a false ceiling: what to consider | I-how | `/services/ceiling-and-false-ceiling-removal` | LIVE |

## 4. Articles: planned (not written)

| ID | Planned URL | Primary keyword | Secondary / questions | Intent | Supports | Priority |
| --- | --- | --- | --- | --- | --- | --- |
| I-1 | `/blog/partition-wall-removal-permission-dubai` | partition wall removal permission Dubai | can a tenant remove a partition · landlord approval to remove a partition · removing an unapproved partition | I-how | `/services/wall-and-partition-demolition` | P1 |
| I-2 | `/blog/demolition-permit-dubai` | demolition permit Dubai | who applies for a demolition permit · DDA demolition permit · DEWA demolition NOC · Dubai Municipality demolition permit | I-how | `/services/partial-and-complete-building-demolition`, `/services/roof-demolition` | P1 |
| I-3 | `/blog/villa-demolition-process-dubai` | villa demolition process Dubai | steps to demolish a villa · villa demolition NOCs | I-how | `/services/partial-and-complete-building-demolition` | P2 |
| I-4 | `/blog/how-to-choose-a-demolition-contractor-dubai` | how to choose a demolition contractor Dubai | what to check before hiring a demolition company · demolition contractor licence check | C | `/`, all services | P1 |
| I-5 | `/blog/demolition-cost-factors-dubai` | demolition cost factors Dubai | what affects strip-out cost · what affects tile removal cost | C | `/services`, all services | P2 (owner input) |
| I-6 | `/blog/office-strip-out-lease-end-dubai` | office strip out at lease end Dubai | shell and core handover · reinstatement works Dubai | I-how | `/services/interior-demolition-and-strip-out` | P2 (owner input) |
| I-7 | `/blog/remove-tiles-or-tile-over` | remove tiles or tile over | can you tile over existing tiles | I-what | `/services/floor-and-wall-tile-removal` | P2 |
| I-9 | `/blog/roof-removal-for-extension-dubai` | roof removal for an extension Dubai | partial roof demolition planning | I-how | `/services/roof-demolition` | P3 |
| I-10 | `/blog/load-bearing-wall-dubai` | load-bearing wall Dubai | how to tell if a wall is load-bearing · structural wall in a Dubai apartment · engineer check before wall removal | I-what / I-how | `/services/wall-and-partition-demolition` | P2 |
| I-11 | `/blog/restore-rented-apartment-original-condition-dubai` | restore rented apartment to original condition Dubai | tenant changes at end of tenancy Dubai · removing tenant improvements before move-out · security deposit and alterations | I-how | `/services/wall-and-partition-demolition` | P2 |
| I-12 | `/blog/apartment-renovation-approval-dubai` | apartment renovation approval Dubai | building management NOC for renovation · developer approval for apartment works · what changes need approval in a Dubai apartment · renovation without approval Dubai | I-how | several services | P2 |
| I-13 | `/blog/villa-modification-permit-dubai` | villa modification permit Dubai | permit to remove a wall in a villa · villa layout change approval · developer NOC for villa modification · DDA building modification permit | I-how | `/services/wall-and-partition-demolition` | P2 |
| I-14 | `/blog/decoration-works-permit-dubai` | decoration works permit Dubai | self-decor permit Dubai · office fit-out permit Dubai · permit for office partition changes · DDA fit-out permit | I-how | `/services/interior-demolition-and-strip-out` | P1 |
| I-15 | `/blog/building-quality-safety-certificate-dubai` | building quality and safety certificate Dubai | Law No. 3 of 2026 Dubai · 20-year-old building inspection Dubai · demolish instead of certificate · old building safety law Dubai | I-what | `/services/partial-and-complete-building-demolition` | P2 |
| I-16 | `/blog/demolition-method-statement-dubai` | demolition method statement Dubai | demolition HSE plan · demolition risk assessment Dubai · neighbour impact study demolition · hoarding layout for demolition | I-what / I-how | `/services/partial-and-complete-building-demolition` | P2 |
| I-17 | `/blog/disconnect-utilities-before-demolition-dubai` | disconnect utilities before demolition Dubai | isolating services before a strip-out · gas disconnection before demolition · telecom NOC for demolition | I-how | `/services/partial-and-complete-building-demolition` | P3 (owner input) |
| I-18 | `/blog/demolish-or-renovate-villa-dubai` | demolish or renovate villa Dubai | villa rebuild vs renovation · knock down and rebuild Dubai · when to demolish an old villa | Commercial investigation / I-what | `/services/partial-and-complete-building-demolition` | P3 (owner input) |
| I-19 | `/blog/preparing-occupied-building-for-demolition-works` | preparing for demolition work in an occupied building | protecting common areas during removal works · dust control during interior demolition · informing neighbours about works | I-how | `/services/interior-demolition-and-strip-out` | P3 (owner input) |
| I-20 | `/blog/kitchen-and-joinery-removal-before-refit` | kitchen removal before renovation Dubai | kitchen cabinet removal · built-in wardrobe removal · dismantling built-in joinery | I-how | `/services/interior-demolition-and-strip-out` | P3 (owner input) |
| I-21 | `/blog/bathroom-strip-out-before-renovation` | bathroom strip-out before renovation | removing bathroom fixtures before renovation · bathroom demolition in an apartment · waterproofing after tile removal | I-how | `/services/floor-and-wall-tile-removal` | P2 (owner input) |
| I-22 | `/blog/midday-break-demolition-planning-dubai` | midday break demolition scheduling Dubai | UAE midday break construction · outdoor work ban summer demolition · midday break exemptions | I-how | `/services/partial-and-complete-building-demolition` | P3 (moved forward from May 2027 at owner's request) |
| I-23 | `/blog/marble-stair-and-wall-cladding-removal` | planning marble stair and wall cladding removal | removing marble from stairs · stone wall cladding removal · granite stair treads | I-how | `/services/marble-and-granite-removal` | P3 (must not target "marble stairs removal", a service secondary) |
| I-24 | `/blog/false-ceiling-removal-exposed-ceiling` | removing a false ceiling for an exposed ceiling | exposed ceiling office · open ceiling design · sprinklers after ceiling removal | I-how | `/services/ceiling-and-false-ceiling-removal` | P3 |
| I-25 | `/blog/evict-tenants-for-demolition-dubai` | evicting tenants for demolition Dubai | 12 months eviction notice demolition · landlord demolish and rebuild tenants · tenant priority to return after demolition | I-how | `/services/partial-and-complete-building-demolition` | P3 (landlords; I-11 covers tenants moving out) |
| I-26 | `/blog/water-damaged-false-ceiling-removal` | water-damaged false ceiling removal | sagging wet ceiling · ceiling leak from unit above · mould above false ceiling | I-how | `/services/ceiling-and-false-ceiling-removal` | P3 |
| I-27 | `/blog/balcony-terrace-tile-removal` | planning balcony and terrace tile removal | balcony waterproofing after tile removal · terrace drain falls · balcony renovation approval | I-how | `/services/floor-and-wall-tile-removal` | P3 |
| I-28 | `/blog/hollow-loose-floor-tiles-removal` | hollow or loose floor tiles | tiles sound hollow when tapped · floor tiles lifting or tenting · replace a few tiles or the whole floor | I-how | `/services/floor-and-wall-tile-removal` | P3 (I-7 owns the tile-over decision) |
| I-29 | `/blog/villa-strip-out-before-renovation` | villa strip-out before renovation | how far to strip a villa · villa interior demolition before refurbishment · what stays in a villa strip-out | I-how | `/services/interior-demolition-and-strip-out` | P3 (residential; I-6 is commercial, E-2 the definition) |
| I-30 | `/blog/remove-unauthorised-extension-dubai` | removing an unauthorised extension Dubai | demolish illegal extension villa · unapproved annex removal · reinstating a villa to approved drawings | I-how | `/services/partial-and-complete-building-demolition` | P3 (must not target "extension or annex demolition", a service secondary) |
| I-31 | `/blog/making-good-after-partition-removal` | making good after partition removal | floor gap after removing a partition · patching a ceiling after wall removal · who pays for making good | I-how | `/services/wall-and-partition-demolition` | P3 (I-1 owns permission, I-10 structure) |
| I-32 | `/blog/replace-damaged-concrete-roof-dubai` | replacing a damaged concrete roof Dubai | repair or replace a concrete roof slab · spalling concrete roof villa · living in a villa during roof replacement | I-how | `/services/roof-demolition` | P3 (must not target "villa roof demolition", a service secondary) |
| I-33 | `/blog/make-opening-in-wall-dubai` | making an opening in a wall Dubai | new doorway in a wall · widen an opening between rooms · serving hatch in a wall · lintel for a new opening | I-how | `/services/wall-and-partition-demolition` | P3 |
| I-34 | `/blog/warehouse-industrial-unit-strip-out-dubai` | warehouse and industrial unit strip-out Dubai | industrial unit handback · warehouse lease end strip-out · contaminated waste in a warehouse | I-how | `/services/interior-demolition-and-strip-out` | P3 (owner override of the near-duplicate risk with I-6) |
| I-35 | `/blog/mall-shop-strip-out-dubai` | planning a shop strip-out in a Dubai mall | mall operator strip-out rules · retail unit handback in a mall · shopfront removal | I-how | `/services/interior-demolition-and-strip-out` | P3 (must not target "shop strip out" or "restaurant strip out Dubai", service secondaries) |
| I-36 | `/blog/glass-office-partition-removal` | planning glass office partition removal | dismantling system partitions · reusing demountable partitions · glass meeting room removal | I-how | `/services/wall-and-partition-demolition` | P3 (must not target "glass partition removal", a service secondary) |
| I-37 | `/blog/office-carpet-vinyl-flooring-removal` | office carpet and vinyl removal | carpet tile removal · removing glued vinyl flooring · flooring adhesive removal office | I-how | `/services/interior-demolition-and-strip-out` | P3 |
| I-38 | `/blog/strip-out-handover-to-fit-out` | strip-out handover to fit-out contractor | what to check after a strip-out · handover between contractors · services capped and labelled | I-how | `/services/interior-demolition-and-strip-out` | P3 (handback to a landlord = I-6) |
| I-39 | `/blog/non-structural-block-wall-removal` | removing a non-structural block wall | block wall removal apartment · internal blockwork removal · block partition removal | I-how | `/services/wall-and-partition-demolition` | P3 (must not target "wall demolition Dubai", service) |
| I-40 | `/blog/staying-at-home-during-renovation-removal-work` | staying at home during renovation removal work | living at home during a strip-out · dust and noise at home during renovation · children and pets during building work | I-how | `/services/interior-demolition-and-strip-out` | P3 ("living in a villa during roof replacement" stays with I-32) |
| I-41 | `/blog/gypsum-bulkhead-cove-ceiling-removal` | removing gypsum bulkheads and cove ceilings | bulkhead removal · cove lighting removal · AC unit hidden in bulkhead | I-how | `/services/ceiling-and-false-ceiling-removal` | P3 |
| I-42 | `/blog/adding-a-floor-to-a-villa-roof-works-dubai` | adding a floor to a villa Dubai (roof works) | extra storey on a villa · roof slab as new floor · villa extra floor approval | I-how | `/services/roof-demolition` | P3 (overlaps I-9, I-32 at the edges) |
| I-43 | `/blog/building-demolition-process-dubai` | multi-storey building demolition process Dubai | steps to demolish a building · apartment block demolition · office building demolition sequence | I-how | `/services/partial-and-complete-building-demolition` | P3 (must not target "building demolition Dubai", service; villas = I-3) |
| I-44 | `/blog/gypsum-partition-removal-planning` | planning gypsum partition removal | what is inside a gypsum partition · drywall partition removal dust · fire-rated gypsum wall | I-how | `/services/wall-and-partition-demolition` | P3 (must not target "gypsum partition removal", service secondary) |
| I-45 | `/blog/tile-and-grid-ceiling-removal-planning` | planning a tile-and-grid ceiling removal | what is in a grid ceiling · lay-in ceiling tile removal order · reusing ceiling tiles | I-how | `/services/ceiling-and-false-ceiling-removal` | P3 (must not target "suspended ceiling removal" or "grid ceiling removal office", service secondaries) |
| I-46 | `/blog/skirting-and-threshold-removal` | removing skirting and thresholds | tiled skirting removal · marble threshold removal · bathroom threshold waterproofing | I-how | `/services/floor-and-wall-tile-removal` | P3 |
| I-47 | `/blog/industrial-building-demolition-planning-dubai` | planning industrial building demolition Dubai | factory demolition planning · steel frame building demolition · demolition of a workshop | I-how | `/services/partial-and-complete-building-demolition` | P3 (must not target "warehouse demolition", service secondary; strip-out = I-34) |
| I-48 | `/blog/open-plan-kitchen-wall-removal-dubai` | removing a kitchen wall for an open-plan layout Dubai | open-plan kitchen apartment Dubai · knocking through kitchen to living room · gas kitchen open plan | I-how | `/services/wall-and-partition-demolition` | P3 (must not target "knock down wall apartment", service secondary) |
| I-49 | `/blog/pitched-villa-roof-removal-dubai` | removing a pitched roof on a villa Dubai | sloped roof removal villa · roof tile removal · replacing a pitched roof | I-how | `/services/roof-demolition` | P3 (must not target "roof demolition Dubai", service) |
| I-50 | `/blog/villa-outbuilding-demolition-planning` | planning villa outbuilding demolition | demolishing servant quarters · removing a villa store room or garage · majlis demolition | I-how | `/services/partial-and-complete-building-demolition` | P3 (must not target "extension or annex demolition", service secondary; unauthorised = I-30) |
| I-51 | `/blog/decorative-gypsum-ceiling-cornice-removal` | removing decorative gypsum ceilings and cornices | cornice removal · coffered ceiling removal · ceiling rose removal | I-how | `/services/ceiling-and-false-ceiling-removal` | P3 (must not target "gypsum ceiling removal", service secondary) |
| I-52 | `/blog/wall-panelling-feature-wall-removal` | removing wall panelling and feature walls | MDF panel removal · acoustic panel removal · mirrored wall removal | I-how | `/services/interior-demolition-and-strip-out` | P3 |
| I-53 | `/blog/strip-out-after-fire-damage` | strip-out after fire damage | fire-damaged apartment clean-out · smoke-damaged ceiling removal · insurance before fire strip-out | I-how | `/services/interior-demolition-and-strip-out` | P3 |
| I-54 | `/blog/demolishing-building-with-basement-dubai` | demolishing a building with a basement Dubai | basement demolition and backfill · retaining walls during demolition · underground car park demolition | I-how | `/services/partial-and-complete-building-demolition` | P3 |
| I-55 | `/blog/double-height-ceiling-removal` | removing ceilings in double-height spaces | atrium ceiling removal · stairwell ceiling removal · high ceiling access | I-how | `/services/ceiling-and-false-ceiling-removal` | P3 |
| I-56 | `/blog/mosaic-tile-removal` | removing mosaic tiles | glass mosaic removal · shower mosaic removal · mosaic feature wall removal | I-how | `/services/floor-and-wall-tile-removal` | P3 |
| I-57 | `/blog/timber-metal-pvc-panel-ceiling-removal` | removing timber, metal and PVC panel ceilings | aluminium ceiling removal bathroom · wooden slat ceiling removal · PVC ceiling panel removal | I-how | `/services/ceiling-and-false-ceiling-removal` | P3 |
| I-58 | `/blog/concrete-canopy-carport-roof-removal` | removing a concrete canopy or carport roof | entrance canopy demolition · carport slab removal · cantilever canopy removal | I-how | `/services/roof-demolition` | P3 |
| I-59 | `/blog/hotel-room-strip-out-dubai` | hotel room strip-out Dubai | hotel refurbishment strip-out · stripping out hotel floors · FF&E removal hotel | I-how | `/services/interior-demolition-and-strip-out` | P3 |
| I-60 | `/blog/combining-two-apartments-dubai` | combining two apartments Dubai | joining two apartments · removing the wall between apartments · merging units approval | I-how | `/services/wall-and-partition-demolition` | P3 |
| I-61 | `/blog/large-format-porcelain-tile-removal` | removing large-format porcelain tiles | porcelain slab removal · big tile removal · large wall tile removal | I-how | `/services/floor-and-wall-tile-removal` | P3 |
| I-62 | `/blog/school-nursery-strip-out-holidays` | school strip-out during the holidays Dubai | nursery refurbishment strip-out · classroom strip-out · summer school works | I-how | `/services/interior-demolition-and-strip-out` | P3 (sector variant) |
| I-63 | `/blog/epoxy-resin-floor-coating-removal` | removing epoxy and resin floor coatings | epoxy floor grinding · resin floor removal warehouse · garage floor coating removal | I-how | `/services/interior-demolition-and-strip-out` | P3 |
| I-64 | `/blog/fire-damaged-building-demolition-dubai` | demolishing a fire-damaged building Dubai | fire-damaged villa demolition · repair or demolish after fire · unsafe building demolition | I-how | `/services/partial-and-complete-building-demolition` | P3 (interior after fire = I-53) |
| I-65 | `/blog/clinic-medical-unit-strip-out-dubai` | clinic strip-out Dubai | medical unit handback · dental clinic strip-out · lead-lined X-ray room removal | I-how | `/services/interior-demolition-and-strip-out` | P3 (sector variant) |

I-8 (`marble removal or polishing`) was merged into `/blog/before-marble-and-granite-come-up` on 2026-12-05 (rule in `14` §3); its keywords are now secondaries of that post (§3). I-10 to I-21 were added on 2026-12-05 with the 30-day plan (`30-DAY-SEO-CONTENT-PLAN.md`).

## 5. Recommended title and H1 changes

**Status (2026-12-25):** implemented for `/` (title, H1, description trimmed to 160), `/about` (title "About Dubai Demolition Waste" without a duplicated brand suffix, H1, description trimmed to 159), `/blog` (H1) and `/contact` (H1). The waste service H1 was done on 2026-12-24. Home and blog H1s use the `h-l` size so the home hero's call buttons stay above the fold. **Home title test:** review Search Console impressions and CTR for `/` around 2027-02-19 (8 weeks); revert if the "company" wording shows no gain.

Titles follow `pageMetadata` (the brand is appended when the total is 60 characters or fewer). Lengths below are estimates before the brand suffix.

| URL | Current title [V] | Recommended title [R] | Current H1 [V] | Recommended H1 [R] |
| --- | --- | --- | --- | --- |
| `/` | Demolition and Waste Services in Dubai | Demolition Company in Dubai: Removal, Demolition and Waste | Demolition and waste services in Dubai | Demolition company in Dubai for removal, demolition and waste |
| `/services` | Demolition and Removal Services in Dubai | (keep) | Services in Dubai | Demolition and removal services in Dubai |
| `/about` | About Us | About Dubai Demolition Waste | About | About Dubai Demolition Waste |
| `/blog` | Demolition and Removal Advice for Dubai Projects | (keep) | Blog | Demolition and removal guides for Dubai projects |
| `/contact` | Contact: Call or WhatsApp +971 55 765 1866 | (keep) | Discuss a project | Contact us about a demolition or removal job |
| `/services/partial-and-complete-building-demolition` | Building Demolition in Dubai | (keep) | Partial and complete building demolition in Dubai | (keep: 51 characters, acceptable) |
| `/services/construction-waste-collection-transportation-disposal` | Construction Waste Collection and Disposal in Dubai | (keep) | Post-demolition construction waste collection, transportation and disposal in Dubai (84 characters) | Construction waste collection and disposal in Dubai  **Implemented 2026-12-24** (`h1` field) |
| 8 area pages containing "Dubai" | e.g. Demolition and Removal in Downtown Dubai, Dubai | e.g. Demolition and Removal in Downtown Dubai | e.g. Demolition and removal in Downtown Dubai | (keep) |

**Meta descriptions below 120 or above 160 characters (crawl 2026-12-05, `16`)** [R]: rewrite to 120–160 characters, answer-first, with the call or WhatsApp number where natural.

| URL | Length now |
| --- | --- |
| `/` | 164 (trim) |
| `/about` | 163 (trim) |
| `/blog/partial-demolition` | 80 |
| `/blog/taking-down-a-false-ceiling` | 88 |
| `/blog/what-to-include-in-a-demolition-enquiry` | 101 |
| `/blog/planning-for-construction-waste` | 102 |
| `/blog/strip-out-or-demolition` | 114 |
| `/blog/before-marble-and-granite-come-up` | 119 |
| `/services/partial-and-complete-building-demolition` | 104 → fixed 2026-12-24 (summary lengthened) |
| `/services/marble-and-granite-removal` | 115 → fixed 2026-12-24 (summary lengthened) |
| `/services/interior-demolition-and-strip-out` | 117 → fixed 2026-12-24 (summary lengthened) |

Post descriptions are best rewritten during each post's update slot in the 30-day plan.

Test the home-page title change against Search Console data before and after (`09` §5). If "company" wording doesn't gain impressions within about 8 weeks, revert.

## 6. Area pages (local intent, one keyword pattern each)

Pattern: **primary keyword = "demolition and removal in {Area}"**; variant "{Area} demolition". All are LIVE. Tier (`07` §2.2) is provisional until Search Console data exists.

| URL | Area | Group | Provisional tier |
| --- | --- | --- | --- |
| `/areas/deira` | Deira | Old Dubai and the Creek | 1 |
| `/areas/bur-dubai` | Bur Dubai | Old Dubai and the Creek | 2 |
| `/areas/al-karama` | Al Karama | Old Dubai and the Creek | 2 |
| `/areas/oud-metha` | Oud Metha | Old Dubai and the Creek | 2 |
| `/areas/al-garhoud` | Al Garhoud | Old Dubai and the Creek | 2 |
| `/areas/al-qusais` | Al Qusais | Old Dubai and the Creek | 2 |
| `/areas/mirdif` | Mirdif | Old Dubai and the Creek | 2 |
| `/areas/downtown-dubai` | Downtown Dubai | City centre | 1 |
| `/areas/business-bay` | Business Bay | City centre | 1 |
| `/areas/difc` | DIFC | City centre | 2 |
| `/areas/al-jaddaf` | Al Jaddaf | City centre | 2 |
| `/areas/jumeirah` | Jumeirah | Marina and coast | 1 |
| `/areas/umm-suqeim` | Umm Suqeim | Marina and coast | 2 |
| `/areas/dubai-marina` | Dubai Marina | Marina and coast | 1 |
| `/areas/jumeirah-beach-residence` | Jumeirah Beach Residence | Marina and coast | 2 |
| `/areas/palm-jumeirah` | Palm Jumeirah | Marina and coast | 1 |
| `/areas/jumeirah-lake-towers` | Jumeirah Lake Towers | Marina and coast | 2 |
| `/areas/al-sufouh` | Al Sufouh | Marina and coast | 2 |
| `/areas/al-barsha` | Al Barsha | Residential communities | 1 |
| `/areas/dubai-hills-estate` | Dubai Hills Estate | Residential communities | 2 |
| `/areas/arabian-ranches` | Arabian Ranches | Residential communities | 2 |
| `/areas/jumeirah-village-circle` | Jumeirah Village Circle | Residential communities | 2 |
| `/areas/motor-city` | Motor City | Residential communities | 2 |
| `/areas/dubai-sports-city` | Dubai Sports City | Residential communities | 2 |
| `/areas/the-springs` | The Springs | Residential communities | 2 |
| `/areas/damac-hills` | DAMAC Hills | Residential communities | 2 |
| `/areas/al-furjan` | Al Furjan | Residential communities | 2 |
| `/areas/dubai-silicon-oasis` | Dubai Silicon Oasis | Residential communities | 2 |
| `/areas/al-quoz` | Al Quoz | Industrial and logistics | 1 |
| `/areas/jebel-ali` | Jebel Ali | Industrial and logistics | 2 |
| `/areas/dubai-investments-park` | Dubai Investments Park | Industrial and logistics | 2 |
| `/areas/ras-al-khor` | Ras Al Khor | Industrial and logistics | 2 |
| `/areas/dubai-south` | Dubai South | Industrial and logistics | 2 |

No area is Tier 3 yet: that tier needs Search Console evidence (`07` §2.2).

## 7. Cannibalisation guard (pairs to watch)

| Keyword | Owner URL | Must not target it | Check |
| --- | --- | --- | --- |
| villa demolition Dubai | building service page | I-3 (uses "villa demolition **process**") | Title of I-3 starts "How villa demolition works…" |
| demolition permit Dubai | I-2 | I-3, the building service page | Service page links to I-2 with the anchor "demolition permits" |
| strip-out | service page (contractor) / live post (vs) / I-6 (lease end) | — | Each title contains its distinct qualifier |
| marble removal | service page | the live marble post, I-8 | I-8 may be merged into the live post |
| false ceiling removal Dubai | ceiling service page | `/blog/taking-down-a-false-ceiling` | The post title has no "Dubai" or "service" |
| construction waste … | waste service page | **every other URL** | Waste lock (§2) |
| demolition company / contractors Dubai | `/` | `/services`, I-4 | I-4 uses "how to choose…" |

## 8. Maintenance

- Before writing anything: find the keyword here. If it's absent, run the decision path in `06` §5, add a row, then add a registry row in `14`.
- After Search Console data arrives: add the columns "GSC clicks / impressions / position (date)" for each row. Never estimate them.
