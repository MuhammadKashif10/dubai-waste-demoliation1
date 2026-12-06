# 15 · Installed SEO skills and how this project uses them

_Created 2026-12-05. Verified on this machine the same day._

## 1. Source and verification

| Check | Result |
| --- | --- |
| Repository | [github.com/AgriciDaniel/claude-seo](https://github.com/AgriciDaniel/claude-seo) (plugin name `claude-seo`, homepage claude-seo.md) |
| Licence | MIT (`.claude/skills/CLAUDE-SEO-LICENSE.txt`) |
| Installed version | **2.7.1**, commit `b209a09` (2026-12-01) |
| Install method | The repository's documented route: the marketplace `agricidaniel-claude-seo` was added and `claude-seo@agricidaniel-claude-seo` installed (user scope, 2026-12-04). Enabled in `~/.claude/settings.json` |
| Runtime | `/seo setup` equivalent run on 2026-12-05. `claude-seo doctor` reports **Runtime: ready · Python 3.14 · Chromium: ready**. The isolated environment lives in the plugin's data folder, not in this repository |
| Recognised by Claude Code | Yes: 29 skills appear as `claude-seo:*`, and 20 agents as `claude-seo:seo-*` |
| Project-scope copy | `.claude/skills/` holds an older skills-only subset (11 skills, same 2.7.1 source, installed 2026-12-02, no scripts). These copies reference plugin scripts they don't contain, so **use the `claude-seo:` versions**. Removing the copies is optional and needs owner approval |
| Not configured (by choice or lack of accounts) | Google APIs (Search Console, GA4, CrUX), DataForSEO, Moz, Bing Webmaster API, Keywords Everywhere, PostHog and Matomo. No paid data is used, so no search volumes exist (consistent with `05` §0) |

The upstream release check through the GitHub API was rate-limited on 2026-12-05. Re-check for a newer release with `/plugin` before the next audit.

## 2. Skills relevant to this site

| Skill | What it does | Use here | Runs without paid APIs? |
| --- | --- | --- | --- |
| `claude-seo:seo-audit` | Full-site audit: crawl, then technical, content, schema, GEO, local, scoring and an action plan | Quarterly full audit (first run: `16`) | Yes |
| `claude-seo:seo-technical` | Crawlability, indexability, headers, redirects, canonicals, CWV, IndexNow | After any code change touching routing or metadata | Yes |
| `claude-seo:seo-page` | Single-URL deep check | Each new article after publishing (`13` §5) | Yes |
| `claude-seo:seo-content` | E-E-A-T, readability, thin content, AI-pattern cleanup | Every draft before `REVIEWED` (`13` §3) | Yes |
| `claude-seo:seo-content-brief` | Competitive brief per page | Writing briefs for `14` rows (`11` §11) | Yes (WebSearch) |
| `claude-seo:seo-schema` | Detect, validate and generate JSON-LD | `12` changes S-1 to S-7 | Yes |
| `claude-seo:seo-sitemap` | Sitemap validation and quality gates | After new articles are added | Yes |
| `claude-seo:seo-geo` | AI-search citability, crawler access, entity grounding | Monthly GEO recheck (`09` §5) | Yes (WebSearch proxy) |
| `claude-seo:seo-agentic` | Agent readiness, llms.txt, accessibility tree | Annual or after layout changes | Yes |
| `claude-seo:seo-local` | GBP, NAP, citations, reviews, local schema | Once the Google Business Profile exists | Yes |
| `claude-seo:seo-cluster` | Keyword clustering, hub-and-spoke planning | Before adding rows to `14` | Yes (SERP overlap via WebSearch) |
| `claude-seo:seo-sxo` | Page-type mismatch against the search results | When a page gets impressions but no clicks | Yes |
| `claude-seo:seo-images` | Alt text, size, format, lazy loading | When real job photos arrive | Yes |
| `claude-seo:seo-drift` | Baseline and compare SEO-critical elements | Before and after every deploy (`13` §4) | Yes |
| `claude-seo:seo-bing` | Bing Webmaster and IndexNow | IndexNow already scripted (`npm run indexnow`); Bing API needs a key | Partly |
| `claude-seo:seo-google` | GSC, URL Inspection, PSI, CrUX, GA4 | **Recommended once credentials exist**: replaces estimates with measured data | No (needs Google credentials) |
| `claude-seo:seo-maps`, `seo-dataforseo`, `seo-backlinks` (paid tiers) | Geo-grid ranks, live SERP and keyword data, backlink metrics | Optional paid upgrades | No |

Not relevant: `seo-ecommerce`, `seo-shopify`, `seo-hreflang` (English only), `seo-programmatic` (it would push toward scaled pages, which conflicts with `07`), `seo-competitor-pages` (no comparison pages planned), `seo-image-gen` (generated images must never be captioned as real work, `11` §8).

## 3. Bundled scripts used in this project

Run through `"$HOME/.claude/plugins/cache/agricidaniel-claude-seo/claude-seo/2.7.1/scripts/claude-seo" run <script>`. In Git Bash, first put Python on `PATH`: `export PATH="$HOME/AppData/Local/Python/bin:$PATH"`.

| Script | Purpose | When |
| --- | --- | --- |
| `crawl_site.py <url> --output … --json` | Bounded crawl with titles, descriptions, H1s, inlinks and schema types | Monthly; after deploys |
| `page_checks.py --file <html> --base-url <url> --json` | Deterministic on-page checks | Each new or changed page |
| `transport_check.py --json <url>` | TLS, HSTS, CSP and redirect checks | Quarterly |
| `content_quality.py --json <file>` | Filler, AI-pattern and repetition scores. Feed it **plain article text**, not full HTML (navigation inflates repetition) | Each draft |
| `drift_baseline.py --skip-cwv <url>` / `drift_compare.py` | Snapshot and diff title, canonical, robots, H1 and schema | Before and after each deploy |
| `sitemap_discovery.py <url> --json` | Sitemap validity | After new URLs |
| `keyword_discover.py --crawl …` | Phrases and questions from the site's own text (no autocomplete unless the owner agrees to send seeds to Google and DuckDuckGo) | Low value here: site boilerplate dominates |
| `validate_audit_data.py` | Validates an audit envelope; numeric keyword fields must stay null without a measured source | With each full audit |

Drift baselines were captured on 2026-12-05 for `/`, `/services/floor-and-wall-tile-removal` and `/blog/partial-demolition`.

## 4. Rules for using the skills in this project

1. The project rules win. If a skill suggests location pages, service × area pages, FAQPage markup, invented ratings, or extra waste pages, `07`, `08`, `12` and `14` override it.
2. Skill output is a draft finding. Check each one against the live site before adding it to the docs, as `16` does.
3. Never paste skill-generated numbers (scores, estimates) into content as facts.
4. Don't enable autocomplete or paid APIs, and don't send site data to third parties, without the owner's agreement.
