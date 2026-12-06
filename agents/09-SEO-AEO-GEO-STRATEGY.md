# 09 · SEO, AEO and GEO strategy

_Created 2026-12-05. Builds on `01`–`08`. Google's position [O-13]: optimising for AI search (AEO and GEO) **is still SEO**: the same indexing, ranking and quality systems apply. This strategy therefore treats AEO and GEO as SEO fundamentals applied to answer and AI surfaces, plus off-site entity work._

## 1. Strategic goals (qualitative; no invented targets)

1. **Get indexed and understood:** all 53 URLs indexed; Google and Bing understand the entity (name, phone, service area, services).
2. **Win the realistic queries first:** removal-specific service queries and P1 informational questions where the current results are weak (`04` §2, `05`).
3. **Build trust signals that competitors have:** Google Business Profile, reviews, real proof.
4. **Become citable:** accurate, sourced, answer-first passages that AI Overviews, ChatGPT search, Perplexity and Copilot can quote.
5. **Measure leads, not just traffic:** calls, WhatsApp clicks, form hand-offs.

No traffic or ranking numbers are promised. Targets are set only after 8 weeks of Search Console baseline data (§5).

## 2. Ranking opportunity order (what to expect first)

| Order | Query type | Why realistic | Pages |
| --- | --- | --- | --- |
| 1 | Brand and navigational | Unique brand; needs only indexing and a GBP | `/`, `/contact` |
| 2 | Removal-specific service queries (tile, marble, false ceiling, partition) | Results are dominated by adjacent services (polishing, tiling, installing) [`04`] | 4 removal and partition service pages |
| 3 | Specific informational questions (partition permission, demolition permit, choosing a contractor) | Answered today by news or by fragmented official pages | I-1, I-2, I-4 |
| 4 | Strip-out, roof and building demolition | Mixed competition; proof and trust needed | Service pages, I-3, I-6 |
| 5 | Head terms ("demolition company Dubai") | Competitors have a GBP and reviews | `/`, then off-site work |
| 6 | Area queries | Depends on area-page enrichment and the GBP | Tier 1 areas |

## 3. Workstreams

### 3.1 Technical SEO (mostly done; maintain)

| Action | Status / owner | Ref |
| --- | --- | --- |
| Keep static rendering, unique metadata, canonicals, sitemap, IndexNow after each deploy | Done; maintain (`npm run indexnow`) | `02` §6 |
| Confirm Google's tools aren't blocked by Hostinger: URL Inspection "Test live URL", PageSpeed Insights, Rich Results Test | **Owner**, now | Audit M5 |
| Search Console: check that "Search generative AI" inclusion is **on** (the default); review Page indexing weekly for 8 weeks | Owner | [O-13] |
| Bing Webmaster Tools: verify (import from GSC), submit the sitemap | Owner | Bing feeds Copilot |
| Fix doubled "Dubai" in 8 area titles; shorten the waste H1; descriptive hub H1s | Code (approval needed) | `08` §5 |
| Slim the Organization JSON-LD on non-home pages | Code | `12` |
| Hostinger: `/media` cache rules, Brotli if available, single-hop `http://www` | Owner (hPanel) | Audit L1–L4 |
| Fix internal links so the two near-orphan posts (1 inlink each) get linked from their service pages and related posts | Code (approval needed), **High** | `10` §2, `16` |
| Tighten the Content-Security-Policy (`default-src`/`script-src`, `object-src 'none'`, `base-uri 'self'`); test so Next.js scripts still load | Code or hosting, Low | `16` |
| Don't lazy-load the first in-content image on `/` (`home-removal.jpg`) | Code, Low | `16` |
| Before and after every deploy: drift compare and page checks with the installed skills | Maintain | `13` §4, `15` |

### 3.2 On-page and content SEO

| Action | Ref |
| --- | --- |
| Service page improvements in `07` §1.3 (P1 pages first) | `07` |
| Publish P1 articles: **I-1, I-2, I-4**, in that order. I-1 and I-2 need no owner facts; I-4 needs care not to claim credentials | `14` |
| Then P2: I-3, I-7, I-8 (merge check); I-5 and I-6 once the owner supplies facts | `14` |
| Expand the 6 existing posts (300–480 words now) with real experience and sources, add real dates | `11`, `14` |
| Area pages: freeze, measure, then enrich Tier 1 | `07` §2 |

### 3.3 AEO (answer engines and featured answers)

Already in place [V]: answer-first summaries, question headings, 34 FAQs, a chooser table, a process section.

| Practice | Rule |
| --- | --- |
| Answer first | Every page and section opens with a 1–3 sentence direct answer that makes sense if quoted alone |
| Question headings | H2s phrased as the searcher's question (`11`) |
| One question, one place | Each question is fully answered on one URL only (`08`, `14`); other pages give a one-line answer and link to it |
| Structured answers | Steps as ordered lists, comparisons as tables, definitions as "X is …" sentences |
| Sources inline | Regulatory statements link the official source [O-n] with the date checked |
| Concrete over vague | Owner-verified specifics (materials, building types, what's included) beat adjectives |
| No FAQPage schema | Retired as a rich result [O-15]; FAQs stay as visible HTML |

### 3.4 GEO (AI search visibility)

| Lever | Action | Owner / code | Ref |
| --- | --- | --- | --- |
| **Entity foundation** | **Google Business Profile** (service-area business, exact name, +971 55 765 1866, categories matching the services); add its URL to `site.sameAs` | **Owner**, highest priority | [O-13], `04` |
| Reviews | Ask real customers for GBP reviews. Never mark up your own reviews on the site | Owner | [O-11] |
| Consistent citations | List the business on a few relevant UAE directories (`04` D-4, D-5) with an identical name and phone; add their URLs to `sameAs` | Owner | — |
| First-hand evidence | Real photos, case studies, named people. This is the "non-commodity content" Google asks for | Owner + content | [O-12], [O-13] |
| Citable passages | Sourced, specific answers in the P1 articles (permits, partition approval, choosing a contractor) | Content | `11` |
| Crawler access | Keep `robots.txt` open to OAI-SearchBot, Claude-SearchBot, PerplexityBot, Bingbot and Googlebot. Training bots (GPTBot, ClaudeBot, Google-Extended) are the owner's licensing choice, not a visibility lever | Maintain | `GEO-ANALYSIS.md` |
| llms.txt | Keep (harmless), but it is **ignored by Google** and not a lever | — | [O-13] |
| Bing | IndexNow after every deploy; Bing Webmaster Tools | Maintain | — |
| Anti-patterns | No hidden text, no AI-directed instructions, no query-variation pages | Never | [O-10], [O-13] |

### 3.5 Off-site and local

| Action | Notes |
| --- | --- |
| GBP setup and weekly activity (photos of real jobs, Q&A answered with site content) | Owner |
| Directory listings with consistent NAP (name and phone; no address) | Owner |
| Relationships: fit-out firms, property managers and landlords who need removal subcontractors, which can produce natural links and mentions | Owner (business development) |
| Never buy links or reviews | Policy |

## 4. Phased roadmap

| Phase | Window (from 2026-12-05) | Deliverables | Blocked by |
| --- | --- | --- | --- |
| **0: Foundations** | Weeks 1–2 | Owner: GBP, Bing verification, Google-tools check, test enquiry, analytics decision. Code (approved): title and H1 fixes, waste H1, Organization JSON-LD slimming, analytics with call, WhatsApp and form events | Owner approvals |
| **1: P1 content** | Weeks 2–6 | I-1, I-2, I-4 published; service page improvements on the 4 removal and partition pages; existing posts get real dates | Owner dates; source re-check (O-2, O-3) |
| **2: Proof and depth** | Weeks 4–10 | Photos and first case studies on service pages; I-3, I-7, I-8 decision; expand existing posts; Tier 1 area enrichment with real jobs | Owner photos and jobs |
| **3: Measure and adjust** | Week 8 onwards | Search Console review: indexing of area pages (tiering decisions), query-to-URL mismatches, CTR on titles; I-5 and I-6 when owner facts exist; I-9 after O-6 is read | GSC data |
| **Ongoing** | Monthly | Refresh cycle (`13` §5), registry upkeep (`14`), the 30-day GEO recheck (`GEO-ANALYSIS.md`) | — |

## 5. Measurement

| Metric | Source | Baseline | Review |
| --- | --- | --- | --- |
| Indexed URLs (of 53 plus new) | GSC Page indexing | Starts at 2026-12-03 submission | Weekly for 8 weeks, then monthly |
| Impressions, clicks, CTR, position per URL and query | GSC Performance | First 8 weeks = baseline | Monthly |
| Query → intended URL match | GSC queries vs `08` | — | Monthly; log mismatches in `08` |
| Brand and entity grounding (WebSearch proxy, `claude-seo:seo-geo`) | 5 queries: brand, tile removal, false ceiling removal, partition permission, strip-out contractor | 2026-12-05: **brand not found**; removal queries dominated by installers and repair services (`16`) | Every 30 days (next 2027-01-03) |
| AI surface appearances | GSC generative AI reports where available [O-13]; manual checks of 5–6 queries in ChatGPT, Perplexity and AI Mode | `GEO-ANALYSIS.md` 2026-12-03 | Every 30 days (next 2027-01-03) |
| Leads: call clicks, WhatsApp clicks, form hand-offs | Analytics (once installed) | — | Monthly |
| GBP views, calls, reviews | GBP Insights | — | Monthly |
| Bing indexed and clicks | Bing Webmaster Tools | — | Monthly |

**Rule:** report only measured numbers, with source and date. Where something can't be measured yet, write "not measured".

## 6. Risks and how this strategy avoids them

| Risk | Mitigation |
| --- | --- |
| Doorway or scaled-content signals from the 33 area pages | Freeze, enrich, tier and possibly consolidate (`07` §2) |
| Thin trust (no GBP, reviews or proof) | Phase 0 and 2 owner actions; no fabricated substitutes |
| Regulatory content going stale or wrong | Source register (`03`), a re-check before each publish (`13`), the date checked shown in the article |
| Cannibalisation as content grows | Keyword map (`08`) and article registry (`14`) are mandatory gates |
| Breaking the owner's waste rule | Waste lock (`08` §2); closed cluster D (`06`) |
| Claims without evidence | `11` banned-claims list; `13` QA gate |
