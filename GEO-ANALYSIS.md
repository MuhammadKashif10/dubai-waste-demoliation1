# AEO / GEO analysis: dubaidemolitionwaste.com

_Checked 2026-12-03 against the live site. Recheck on **2027-01-03**._

Google's position (Search Central, AI optimisation guide): optimising for AI search **is still SEO**. AI Overviews and AI Mode use Google's normal index, so the same fundamentals apply. ChatGPT, Perplexity and Copilot lean more on off-site brand signals (Google Business Profile, directories, Reddit, YouTube) and on Bing's index.

## Readiness: about 70/100 (checklist heuristic, not a predicted citation rate)

| Area | State | Notes |
| --- | --- | --- |
| Citability (25) | Strong | Every service, area and blog page opens with a self-contained answer. 34 FAQs written as real questions. A "Which service do I need?" table. |
| Structure (20) | Strong | One H1 per page. Question-style H2s on service and area pages. Lists, a table, and an FAQ block on every service page. |
| Multi-modal (15) | Weak | Stock or generic images only. No real project photos and no video. |
| Authority and brand (20) | Weak | New domain. No Google Business Profile, reviews, social profiles or mentions yet. Blog posts have no publish dates. |
| Technical access (20) | Strong | Fully server-rendered HTML. All crawlers allowed. Sitemap submitted to Search Console. IndexNow is ready. `llms.txt` exists (optional; Google ignores it). |

## Search and entity grounding check (WebSearch proxy, 2026-12-03)

A point-in-time check through one web search tool, not a live AI assistant test. Results change daily.

| Query | Site appears? | Who appears instead |
| --- | --- | --- |
| "Dubai Demolition Waste" dubaidemolitionwaste.com | No | Dubai Municipality C&D waste documents, news |
| tile removal service Dubai | No | Cleaning and tiling firms, Dubizzle ads |
| interior strip-out demolition company Dubai | No | A demolition firm's Google Business Profile, directories, fit-out firms |
| who removes marble flooring in a Dubai villa | No | Marble polishing firms (none answer the removal question directly) |
| how to get construction waste collected after demolition in Dubai | No | Dubai Municipality circulars and guides |

**Reading:** not appearing is expected for a domain that went live this week and has only just been submitted. The competing results are mostly classified ads and pages that don't answer the question, which is a gap these pages are built to fill. One competitor that does show up has a **Google Business Profile with reviews**, which is the single strongest local and AI-answer signal still missing here.

## AI crawler access (robots.txt: `Allow: /` for all, `/api/` blocked)

| Crawler | Governs | Status |
| --- | --- | --- |
| Googlebot | Google Search, AI Overviews, AI Mode | Allowed |
| Bingbot | Bing and Copilot | Allowed |
| OAI-SearchBot | ChatGPT Search citations | Allowed |
| Claude-SearchBot | Claude search citations | Allowed |
| PerplexityBot | Perplexity answers | Allowed |
| GPTBot, ClaudeBot, CCBot, Google-Extended, Applebot-Extended | Model training only | Allowed (a licensing choice, not a visibility one) |

## Changes made in this pass

1. **Question headings on service pages:** "What does … involve?", "What can be included in the job?", "What details help with a quote?".
2. **Question headings on area pages:** "Which services are available in …?", "What should I tell you about a project in …?".
3. **"Which service do I need?" table on /services:** eight plain situations mapped to the right service. It's quotable, and it matches how people phrase questions to AI assistants.
4. **"Last reviewed December 2026"** on service and area pages, plus a sitemap `lastmod` for them, driven by one date in `lib/site.ts` (`contentReviewed`). Update that date only when the copy is actually reviewed.
5. **IndexNow:** key file `public/c391ced9c81d61bfe7f72ceb1a3b6f1f.txt` and `npm run indexnow`. After each deploy, this tells Bing (which feeds Copilot and ChatGPT's Bing-based results) which pages changed.

## Top 5 remaining actions (need the owner)

1. **Google Business Profile** as a service-area business, with the same name and phone (+971 55 765 1866). Then ask real customers for reviews. Send the profile URL so it can go into `site.sameAs`.
2. **Real project photos** (before and after, the kind of building, the area), with honest captions. This is the biggest gap in first-hand evidence (E-E-A-T).
3. **Consistent listings** on a few real UAE directories, and social profiles if the business uses them, all with exactly the same name and phone. Add each URL to `site.sameAs`.
4. **Blog publish dates** (`publishedAt` in `lib/posts.ts`) for when each post was really first published.
5. **Licences or approvals** (for example a Dubai Municipality waste-transport permit), but **only if the business holds them**, with the permit number. This is a strong trust signal for the construction-waste service and is not on the site today because it hasn't been confirmed.

## Deliberately not done

- No `FAQPage` schema (Google retired that rich result in May 2026). The FAQs stay as visible content.
- No regulatory claims (Dubai Municipality rules, recycling percentages) in the copy. They change and need checking against the official documents first.
- No hidden text, AI-directed instructions or keyword-stuffed location pages.

## 30-day recheck (2027-01-03)

- Search Console: indexed pages (expect most of the 53 URLs), the queries that bring impressions, and any Rich Results errors.
- Repeat the five queries above, and also ask ChatGPT, Perplexity and Google AI Mode "who does tile removal / strip-outs in Dubai".
- Bing Webmaster Tools: indexed count after `npm run indexnow`.
