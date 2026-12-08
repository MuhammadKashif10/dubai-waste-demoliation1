# 17 · Publishing QA log

_One entry per release, newest first. Each entry records the `13` §3 pre-publish checklist, the `13` §8 scorecard and the post-publish actions still open. Add an entry whenever an article is published or materially updated._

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
