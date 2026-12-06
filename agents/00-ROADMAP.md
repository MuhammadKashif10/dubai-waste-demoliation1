# 00 · Documentation roadmap

_Created 2026-12-05. Foundation: [`../PROJECT-AUDIT.md`](../PROJECT-AUDIT.md) (audit of commit `624c43f`)._

This roadmap lists every file in `agents/`, what it is for, what it depends on, and the order it was written in. The files are numbered in build order: each one only depends on files with lower numbers.

## Ground rules for every file

1. **Verified before claimed.** Facts are labelled as in the audit: **[V]** verified in the repo or on the live site; **[S]** from a third-party search result; **[O]** from an official primary source listed in `03-SOURCES.md`; **[U]** unknown; **[R]** recommendation.
2. **No invented numbers.** No search volume, keyword difficulty, ranking, price, timeline or credential appears unless it comes from a measured tool or the owner. Keyword priority is qualitative (see `05`).
3. **The owner's constraints win** (from the original brief, recorded in `IMPLEMENTATION-STATUS.md`):
   - Keep the 8 existing services.
   - **No new pages or services for construction debris, renovation waste, demolition waste or construction waste.** Waste is covered only by the existing waste service page and the existing waste-planning post.
   - Light demolition and dismantling can be represented where relevant.
   - No invented business credentials, reviews, certifications, addresses or claims.
4. **Documentation only.** Nothing in `agents/` changes website code or content. Every change is written as a recommendation for a later, separately approved step.

## Files

| # | File | Purpose | Depends on | Covers brief item |
| --- | --- | --- | --- | --- |
| 00 | `00-ROADMAP.md` | This plan: files, purpose, dependencies, build order | `PROJECT-AUDIT.md` | — |
| 01 | `01-PROJECT-OVERVIEW.md` | Business, niche, offer, audiences, constraints, current state in one page | Audit | 1 |
| 02 | `02-SITE-ARCHITECTURE.md` | Full URL inventory, hierarchy, templates, navigation, technical stack, URL rules for new pages | Audit, live sitemap | 2 |
| 03 | `03-SOURCES.md` | Register of the official and third-party sources used, with what each one verifies and how reliable it is | Research | Supports 6, 7, 9 |
| 04 | `04-COMPETITOR-AND-GAP-ANALYSIS.md` | Search-result research per service theme: who ranks, what type of page, weaknesses, content gaps, positioning | 01, 02, 03 | 6 |
| 05 | `05-KEYWORD-RESEARCH.md` | Keyword universe per service, modifiers, question queries, qualitative priority method (no invented volumes) | 01, 04 | 4 |
| 06 | `06-SEARCH-INTENT-AND-CLUSTERS.md` | Intent classes, topical clusters (pillar and spokes), which intent each page type serves | 05 | 5 |
| 07 | `07-SERVICE-AND-LOCATION-STRATEGY.md` | Rules and improvement plan for the 8 service pages and 33 area pages (doorway-risk handling) | 02, 04, 06 | 3 |
| 08 | `08-KEYWORD-MAP.md` | Every target keyword mapped to exactly one URL (live or planned), with secondary terms and intent | 05, 06, 07 | 4 |
| 09 | `09-SEO-AEO-GEO-STRATEGY.md` | Search, answer-engine and AI-search strategy, prioritised actions and measurement | 01–08 | 7 |
| 10 | `10-TOPICAL-AUTHORITY-AND-INTERNAL-LINKING.md` | Authority plan per cluster and the internal-linking rules and matrix | 06, 08 | 8 |
| 11 | `11-CONTENT-WRITING-STANDARDS.md` | How every service page, area page and article is written: structure, tone, sourcing, banned practices | 03, 06, 09 | 9 |
| 12 | `12-SCHEMA-GUIDELINES.md` | Which JSON-LD each page type gets, which properties need verified facts, and what never to mark up | 02, 03, 09 | 10 |
| 13 | `13-PUBLISHING-AND-QA.md` | Publishing workflow, pre-publish checklist, post-publish checks, refresh cadence | 10, 11, 12 | 11 |
| 14 | `14-ARTICLE-REGISTRY.md` | One row per existing or planned article: primary keyword, intent, target URL, status. Used to prevent cannibalisation | 08, 10 | 12 |
| 15 | `15-SEO-SKILLS.md` | Installed Claude SEO skills (v2.7.1): source, verification, capabilities, scripts and project rules for using them | 13 | Added 2026-12-05 |
| 16 | `16-SKILL-AUDIT-2026-12-05.md` | Fresh audit with the skills; gap analysis against these docs and the changes made | All, 15 | Added 2026-12-05 |
| — | `README.md` | Master index: what each file is for, who uses it, and how to use the system | All | — |

## Dependency graph

```
PROJECT-AUDIT.md
      │
      ├── 01 Overview ──┐
      ├── 02 Architecture ─┤
      │                  ├── 04 Competitors & gaps ──┐
      └── 03 Sources ────┘                           │
                                                     ├── 05 Keywords ── 06 Intent & clusters ──┐
                                                     │                                         ├── 07 Service & location ──┐
                                                     │                                         │                           ├── 08 Keyword map ──┬── 10 Authority & linking ──┐
                                                     │                                         │                           │                    └── 14 Article registry ◄──┤
                                                     └─────────────────────────────────────────┴───────────────────────────┴── 09 SEO/AEO/GEO ── 11 Writing standards ── 12 Schema ── 13 Publishing & QA
                                                                                                                                                                          README (last)
```

## Verification after each file

After writing each file:

1. Every site path it mentions (`/services/…`, `/areas/…`, `/blog/…`) is checked against the live sitemap. Planned paths must be declared `PLANNED` in `14-ARTICLE-REGISTRY.md`.
2. Facts are checked against `PROJECT-AUDIT.md` and `03-SOURCES.md` for consistency.
3. The file is checked for invented numbers (volumes, prices, timings, credentials).
4. Any change to an earlier file is made explicitly and noted in the final report.

## Out of scope

- Writing articles or page copy.
- Changing website code, data files or configuration.
- Committing or pushing (the owner must approve).
