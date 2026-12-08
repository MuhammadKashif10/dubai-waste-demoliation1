# SEO content and project documentation: dubaidemolitionwaste.com

_Created 2026-12-05. Built on `../PROJECT-AUDIT.md`. Documentation only: nothing in this folder changes the website, and no article has been written._

This folder is the operating manual for growing the site's search visibility (Google, Bing and AI search) without breaking the owner's rules. Anyone writing, editing or coding for the site, human or AI agent, should read this file first.

## 1. Binding rules (apply to every file and every task)

1. **8 services, fixed.** No new service pages unless the owner adds a real service.
2. **No new waste or debris pages.** No pages for construction debris, renovation waste, demolition waste or construction waste. Waste content lives only on `/services/construction-waste-collection-transportation-disposal` and `/blog/planning-for-construction-waste`.
3. **No invented facts:** no credentials, licences, reviews, certifications, addresses, prices, years, job counts or authors without owner evidence.
4. **Contact:** +971 55 765 1866 (call or WhatsApp). **No email.**
5. **Never invent search volumes.** Priorities are qualitative until Search Console data exists.
6. **One primary keyword per URL**, recorded in `08` and, for articles, in `14`.
7. **No new area pages and no service×area pages** (doorway risk).
8. **Hosting:** GitHub `main` → Hostinger. Do not deploy to Vercel. Nothing is committed or pushed without owner approval.

## 2. Files

| File | What it is for | Use it when | Depends on |
| --- | --- | --- | --- |
| [`00-ROADMAP.md`](00-ROADMAP.md) | Plan of this system: files, dependencies, build and verification method | Changing or extending the documentation | Audit |
| [`01-PROJECT-OVERVIEW.md`](01-PROJECT-OVERVIEW.md) | Business, niche, audiences, conversion model, owner constraints, known unknowns | Onboarding; checking whether a fact is known | Audit |
| [`02-SITE-ARCHITECTURE.md`](02-SITE-ARCHITECTURE.md) | URL inventory (53 URLs), hierarchy, data files, URL rules, technical stack | Planning any new URL or code change | Audit, live sitemap |
| [`03-SOURCES.md`](03-SOURCES.md) | Register of official (O-), media (C-) and competitor/directory (D-) sources with reliability levels; owner-supplied facts | Citing any regulation or fact | Research |
| [`04-COMPETITOR-AND-GAP-ANALYSIS.md`](04-COMPETITOR-AND-GAP-ANALYSIS.md) | What ranks for each service theme, competitor profiles, content gaps, positioning | Deciding what content to create | 01–03 |
| [`05-KEYWORD-RESEARCH.md`](05-KEYWORD-RESEARCH.md) | Keyword universe per service, questions, qualitative priority method, excluded keywords | Finding or rating keywords | 01, 04 |
| [`06-SEARCH-INTENT-AND-CLUSTERS.md`](06-SEARCH-INTENT-AND-CLUSTERS.md) | Intent classes, page-type intent, clusters A–F, conflict resolutions, decision path for new keywords | Classifying a new keyword or topic | 05 |
| [`07-SERVICE-AND-LOCATION-STRATEGY.md`](07-SERVICE-AND-LOCATION-STRATEGY.md) | Standards and improvement plan for 8 service pages and 33 area pages (freeze, measure, tier) | Editing a service or area page | 02, 04, 06 |
| [`08-KEYWORD-MAP.md`](08-KEYWORD-MAP.md) | **Single source of truth:** every keyword → one URL (live or planned); recommended title and H1 changes; cannibalisation guard | Before any writing or title change | 05–07 |
| [`09-SEO-AEO-GEO-STRATEGY.md`](09-SEO-AEO-GEO-STRATEGY.md) | Goals, realistic ranking order, workstreams (technical, on-page, AEO, GEO, off-site), phased roadmap, measurement | Planning the next month's work | 01–08 |
| [`10-TOPICAL-AUTHORITY-AND-INTERNAL-LINKING.md`](10-TOPICAL-AUTHORITY-AND-INTERNAL-LINKING.md) | Authority plan per cluster, current link baseline, linking rules, link matrix, code notes | Adding links or publishing a page | 06, 08 |
| [`11-CONTENT-WRITING-STANDARDS.md`](11-CONTENT-WRITING-STANDARDS.md) | Voice, templates, sourcing, safety wording, images, authorship and dates, brief checklist | Writing or editing any copy | 03, 06, 09 |
| [`12-SCHEMA-GUIDELINES.md`](12-SCHEMA-GUIDELINES.md) | Current JSON-LD, eligibility, rules per page type, recommended changes S-1 to S-7, templates | Touching `lib/seo.ts` or adding page types | 02, 03, 09 |
| [`13-PUBLISHING-AND-QA.md`](13-PUBLISHING-AND-QA.md) | Roles, statuses, pre-publish checklist, release steps (deploy, IndexNow, GSC), refresh cadence, scorecard | Publishing or refreshing anything | 10–12 |
| [`14-ARTICLE-REGISTRY.md`](14-ARTICLE-REGISTRY.md) | Every existing (E-1 to E-6) and planned (I-1 to I-21) article with its unique keyword and status; rejected topics | **Gate** before briefing any article | 08, 10 |
| [`15-SEO-SKILLS.md`](15-SEO-SKILLS.md) | Installed SEO skills, what each does and how to run its scripts here | Running audits, QA checks, drift monitoring | 13 |
| [`16-SKILL-AUDIT-2026-12-05.md`](16-SKILL-AUDIT-2026-12-05.md) | Fresh skill-based audit (2026-12-05), gap analysis and the doc changes it caused | Seeing what is open and why | All |
| [`17-QA-LOG.md`](17-QA-LOG.md) | Release-by-release QA record: pre-publish checklist, scorecard and open post-publish actions | After every publish or material update | 11, 13, 14 |
| [`30-DAY-SEO-CONTENT-PLAN.md`](30-DAY-SEO-CONTENT-PLAN.md) (and `.pdf`) | Day-by-day publishing plan 2026-12-07 to 2027-01-05: 20 new articles and 6 updates, with outlines, questions, links and sources; documents the shortfall against 60 slots | Scheduling and briefing articles | 03, 05–14 |

## 3. How to use the system

### Writing a new article

1. `14`: pick the next `PLANNED` row in the recommended order, or propose a new one (§5 of `14`).
2. `08` and `06`: confirm the primary keyword and intent, and what the siblings own.
3. `03`: re-check the sources (within 30 days for regulations).
4. `11`: build the brief (§11 checklist) and write to the template.
5. `10`: plan the pillar and sibling links.
6. `12`: prepare the `BlogPosting` data (real dates only).
7. `13`: checklist, scorecard ≥ 12/14, owner approval, release, IndexNow, GSC.
8. `14`: update the status and date.

### Improving a service or area page

`07` (plan for that page) → `08` (keyword unchanged?) → `11` (standards) → `13` (QA).

### Monthly review

`09` §5 (metrics) → update `08` with real GSC data → `13` §6 (refresh due?) → `07` §2.2 (area tiers after 8–12 weeks).

## 4. Labels used throughout

| Label | Meaning |
| --- | --- |
| [V] | Verified on the live site or in the code |
| [O] / O-n | Official source (Dubai government or Google documentation) in `03` |
| [S] / C-n, D-n | Third-party source (media, competitor, directory) in `03` |
| [U] | Unknown: owner to supply; never assumed |
| [R] | Recommendation, not implemented |
| P1 / P2 / P3 | Qualitative priority (`05` §2) |
| LIVE / PLANNED / … | Page or article status (`08`, `13` §2, `14`) |

## 5. Current snapshot (2026-12-05)

- **Site:** 53 indexable URLs: home, 5 hubs and core pages, 8 services, 33 areas, 6 posts. Sitemap submitted to Google; IndexNow submitted.
- **Planned articles:** 20 (4 at P1: I-1 partition permission, I-2 demolition permit, I-4 choosing a contractor, I-14 decoration works permit), scheduled with 6 updates in `30-DAY-SEO-CONTENT-PLAN.md`. I-8 was merged into the marble post.
- **Top owner actions:**
  - Google Business Profile
  - Bing Webmaster Tools
  - check that Google's testing tools aren't blocked by Hostinger
  - real post dates, job photos and permit facts
  - an analytics decision
- **Top code recommendations** (each needs approval):
  - title and H1 fixes (`08` §5)
  - service ↔ guide links (`10` §5): **High**, two posts have only 1 inlink (`16`)
  - Organization JSON-LD slimming (`12` S-1)

## 6. Maintenance

- **Next scheduled recheck:** 2027-01-03 (competitor results `04`, GEO checks, source re-reads).
- When a fact changes, fix it in the file that owns it (`01` business facts, `03` sources, `08` keywords, `14` articles), then update the files that reference it.
- Before relying on a regulatory fact, check its "checked" date in `03`.
