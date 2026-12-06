# 13 · Publishing workflow and quality control

_Created 2026-12-05. The deployment facts are verified [V]: GitHub `main` → Hostinger auto-deploy (live about 2 minutes after a push on 2026-12-03), and `npm run indexnow` submits URLs to IndexNow. Nothing is published without the owner's approval._

## 1. Roles

| Role | Who | Responsibility |
| --- | --- | --- |
| Owner / approver | Business owner | Supplies facts, photos and dates; approves every publish, commit and push |
| Writer | Person or AI-assisted writer | Drafts to `11`; never publishes |
| Reviewer | Someone who knows the work (owner or delegate) | Checks every fact and claim against `03` and owner records |
| Implementer | Developer (or Claude with approval) | Adds content to `lib/*.ts`, builds, verifies, commits, pushes |

## 2. Workflow and statuses (tracked in `14`)

```
IDEA → BRIEFED → DRAFTED → REVIEWED → APPROVED → PUBLISHED → (REFRESH-DUE → UPDATED)
                                                     ↘ MERGED / RETIRED (with a 301)
```

| Step | Gate to pass |
| --- | --- |
| IDEA → BRIEFED | Keyword in `08`, unique primary; registry row; brief uses `11` §11 |
| BRIEFED → DRAFTED | Draft follows `11` §3 for its page type |
| DRAFTED → REVIEWED | §3 pre-publish checklist passed by the reviewer |
| REVIEWED → APPROVED | Owner signs off on the content and any business claims |
| APPROVED → PUBLISHED | §4 release steps done and §5 post-publish checks passed |

## 3. Pre-publish checklist

### Content and accuracy

- [ ] One primary keyword, matching `08` and `14`; no other URL targets it.
- [ ] Intent matches the page type (`06` §2); doesn't answer a sibling's main question in full.
- [ ] Every regulatory statement links a level A source re-checked within 30 days; the date checked is shown.
- [ ] No unverified fee, timeline, price or credential (`11` §1, §6).
- [ ] No banned words or claims (`11` §2): best, No. 1, guaranteed, fully licensed (unless evidenced)…
- [ ] Phone exactly "+971 55 765 1866"; **no email** anywhere.
- [ ] The waste rule is respected (no waste-topic content outside the 2 allowed URLs).
- [ ] Safety wording correct (asbestos, structural) per `11` §7.
- [ ] Spelling British; sentence-case headings; paragraphs of 2–4 sentences.

### SEO elements

- [ ] Title ≤ 60 characters, or the brand suffix drops automatically (the existing `pageMetadata` rule); unique.
- [ ] Meta description 120–160 characters, unique, includes the call or WhatsApp number where natural (existing pattern).
- [ ] One H1; H2s are questions where natural; "In short" answer present (articles).
- [ ] Slug is final (lowercase, hyphenated, no date) and matches the registry.
- [ ] Internal links per `10` §3: pillar link in the first 30% and at the end; 1–2 siblings; anchors follow the rules.
- [ ] Planned inbound links: at least 3 pages will link to the new URL on publish day.
- [ ] Images: real or clearly generic; new file names; alt text per `11` §8.

### Structured data and technical

- [ ] JSON-LD per `12` §4; no placeholders; real `datePublished` (articles).
- [ ] `npm run typecheck`, `npm run lint` and `npm run build` pass.
- [ ] The page check script (`smoke.mjs` pattern from the audit) passes on a local `next start`: 200 status, one H1, unique title and description, canonical, valid JSON-LD, correct tel and WhatsApp links, no email strings, all internal links 200.
- [ ] Mobile check at 390 px: no horizontal overflow; floating buttons don't cover key content.
- [ ] Skill checks (`15` §3): `page_checks.py` on the built page (no High findings); `content_quality.py` on the article's plain text (filler and AI-pattern scores 0; investigate any "repetitive" flag); `claude-seo:seo-content` review for E-E-A-T before `REVIEWED`.

## 4. Release steps

1. Owner approval recorded (registry row → `APPROVED`, with date).
2. Commit with a meaningful message; **push only with owner approval**. The push to `main` deploys to Hostinger.
3. Wait for the deploy (check the new URL returns 200 and shows the new content). Before pushing, capture a drift baseline of any changed existing URL (`drift_baseline.py`); after the deploy, run `drift_compare.py` and resolve any unexpected title, canonical, robots, H1 or schema change.
4. Run **`npm run indexnow`** (all sitemap URLs) or `npm run indexnow -- https://dubaidemolitionwaste.com/blog/{slug}`.
5. Search Console → URL Inspection → **Request indexing** for the new or changed URL.
6. Registry row → `PUBLISHED`, with the publish date and commit hash.

## 5. Post-publish checks

| When | Check | Action if it fails |
| --- | --- | --- |
| Same day | Live URL 200; title, H1, canonical and JSON-LD correct; appears in `/sitemap.xml`; inbound links live (confirm with `crawl_site.py`: the new URL has at least 3 inlinks) | Fix and redeploy |
| Day 3–7 | URL Inspection: indexed? | If "Discovered/Crawled – not indexed" after 2 weeks, strengthen internal links and quality; don't resubmit repeatedly |
| Week 4 | GSC queries for the URL match its keyword row in `08`? | If another URL ranks for this page's primary keyword, treat it as cannibalisation (§7) |
| Week 8 | Impressions and CTR baseline recorded in `08` | Title or description test if CTR is low compared with similar pages |

## 6. Refresh cadence

| Content | Review interval | Trigger for an earlier review |
| --- | --- | --- |
| Articles citing regulations (I-1, I-2, I-3, I-4) | Every **3 months** | Any change on DM, DDA or DEWA pages; a reader or owner flags an error |
| Service pages | Every 6 months | New owner facts, photos, services or prices |
| Area pages (Tier 1) | Every 6 months | New jobs in the area |
| Other articles | Every 12 months | Search Console decline |

**Refresh rules:**
- Update `updatedAt` and `site.contentReviewed` **only when content materially changes** [O-12].
- Re-check every source and update the "checked {Month YYYY}" text.
- Run `npm run indexnow` after the deploy.

## 7. Cannibalisation and conflict handling

1. **Detect:** in Search Console, check whether 2 URLs get impressions for the same primary keyword, or the wrong URL ranks (compare with `08`).
2. **Decide:**
   - (a) sharpen both pages' intent and titles, and add a link from the weaker page to the right one with a descriptive anchor;
   - (b) if they really serve the same intent, **merge** the weaker into the stronger, 301 the old URL and update internal links;
   - (c) record the decision in `14` (status `MERGED`) and `08`.
3. Never fix cannibalisation by `noindex`ing a page that has unique, useful content.

## 8. Quality scorecard (review before `APPROVED`)

Score each 0–2. Publish only at **≥ 12 out of 14**, with no zeros in rows 1–3.

| # | Criterion | 0 | 1 | 2 |
| --- | --- | --- | --- | --- |
| 1 | Accuracy and sourcing | Unsourced claims | Mostly sourced | Every claim traced (`03`/owner) |
| 2 | No invented business claims | Any present | — | None |
| 3 | Unique intent (no overlap) | Overlaps a live page | Partial overlap | Distinct |
| 4 | Answer-first and citable | No direct answer | Answer buried | 2–4 sentence standalone answer |
| 5 | First-hand experience | None | Generic | Specific owner experience or photos |
| 6 | Structure and readability | Wall of text | Some structure | Question H2s, lists and tables |
| 7 | Internal links and CTA | Missing | Partial | Per `10` and the CTA present |

## 9. Incident handling

- **Factual error found live:** correct within 24 hours, update `updatedAt`, add a short "Corrected {date}: …" note for regulatory content, redeploy, run IndexNow.
- **Owner withdraws a claim** (for example a permit lapses): remove it from copy and schema the same day.
- **Site-wide break after deploy:** revert the commit (with owner approval), redeploy, then investigate.
