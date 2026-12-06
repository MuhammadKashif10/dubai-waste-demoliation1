# 11 · Content writing standards

_Created 2026-12-05. Applies to every service page change, area enrichment and article. Based on Google's helpful-content guidance [O-12], spam policies [O-10] and AI-features guidance [O-13], and on the site's existing voice [V]._

## 1. Non-negotiables

1. **Every fact is traceable.** It must be verified on the site [V], from an official source in `03` [O], or supplied by the owner (recorded in `03` §5). If it can't be traced, cut it.
2. **No invented business claims:** no licences, approvals, insurance, years in business, job counts, team size, awards, "trusted by", reviews, ratings or prices unless the owner provides them with evidence.
3. **No email address**, ever. Contact is **+971 55 765 1866** by call or WhatsApp, written exactly like that.
4. **Waste rule:** waste and debris topics are written only on the waste service page and `/blog/planning-for-construction-waste`. Other pages may mention that waste can be cleared and link there.
5. **One intent per URL.** Check `08` and `14` before writing; do not answer another page's main question in full.
6. **People first.** Write for someone about to have work done in Dubai, not for a search engine [O-12].

## 2. Voice and style [V: matches the live site]

| Aspect | Standard |
| --- | --- |
| Spelling | **British English** (neighbourhood, organise, metres), as the site already uses |
| Tone | Plain, calm, practical. Short sentences. No hype |
| Person | "We" for the business, but only for what the business actually does. "You" for the reader |
| Headings | Sentence case ("What does tile removal involve?") |
| Numbers | Digits for measurements and counts; AED for money (only owner-supplied or sourced figures) |
| Names | Brand: **Dubai Demolition Waste**. Authorities in full on first use, abbreviation after: "Dubai Municipality (DM)", "Dubai Development Authority (DDA)", "Dubai Electricity and Water Authority (DEWA)" |
| Avoid | "best", "No. 1", "leading", "cheapest", "guaranteed", "fully licensed" (unless evidenced), "world-class", "seamless", "hassle-free", "in today's fast-paced world", filler intros |
| Jargon | Explain it once: "strip-out (clearing an interior back to an agreed level)", "NOC (no-objection certificate)" |

## 3. Structure templates

### 3.1 Article (I-how / I-what / C)

```
H1: the question or topic, using the primary keyword naturally (≤ 65 characters incl. brand handling)
"In short" answer box: 2–4 sentences that fully answer the H1 on their own (citable)
Intro (≤ 80 words): who this is for and the situation in Dubai
H2 sections phrased as the reader's sub-questions (3–6), each opening with a 1–2 sentence answer
  - Steps → ordered list · Comparisons → table · Requirements → checklist
  - Official facts link to the source, with "checked {Month YYYY}"
"What this means for your project" (practical next steps)
Link to the pillar service page (also once in the first 30% of the body)
Closing CTA (existing component: call / WhatsApp)
Sources list (official sources, date checked)
```

### 3.2 Service page additions (section-level)

```
Answer: "{Service} takes out / removes … in Dubai properties." (already present)
New FAQ: question from 05 §3 → 2–3 sentence answer → "Read more: {article}" if one exists
Proof block (owner material only): photo + caption "Property type · area · what was removed · month/year"
Trust facts (owner evidence only): e.g. "Licensed activity: … (licence no. …)"
```

### 3.3 Area page enrichment (Tier 1, real jobs only)

```
"Recent work in {Area}" — 1–3 job notes: property type, what was removed, an access note the team actually met
Area-specific practicalities (only first-hand): loading, service lifts, community rules met on real jobs
```

Never swap area names into the same paragraph across pages.

## 4. Length and depth

No fixed word counts. Length follows the question.

| Content | Typical range | Depth test |
| --- | --- | --- |
| Service page | 600–1,000 words (now 540–630) | Could a buyer decide to call after reading, without needing another site? |
| Process or permit article (I-2, I-3) | 900–1,500 | Every step answered with who, what, where (portal) and documents, each sourced |
| Decision article (I-7, I-8, strip-out vs demolition) | 600–1,000 | A clear recommendation per situation, ideally in a table |
| Existing short posts (326–480) | Expand to the depth test, not to a number | Add real experience, sources and a comparison or checklist |

## 5. Keyword use (natural)

- Primary keyword: in the title, the H1 and the "In short" answer (naturally), and once in a H2 if natural. **No density targets.**
- Secondary keywords: as natural phrasing in H2s and body text where they fit the meaning.
- Never: lists of area names, repeated "in Dubai" on every sentence, hidden or tiny text, keyword-stuffed alt text [O-10].

## 6. Sourcing rules

| Claim type | Required source | How to write it |
| --- | --- | --- |
| Regulation, permit, fee, timeline | Level A source in `03`, re-checked within 30 days before publishing | "According to the Dubai Development Authority's demolition permit page (checked December 2026), the contractor applies…" + link |
| Level B source | Allowed only for general statements ("a DEWA NOC is part of the process") | Avoid specifics until upgraded to A |
| Market context | Level C media | "Khaleej Times reported…" with link. Never the only basis for a rule |
| Business practice | Owner | Phrase as the business's practice only after confirmation |
| Competitor content | — | Never cite, never copy |

Fees and processing times change. Prefer "check the current fee on the portal" over quoting a number. If a number is quoted, show the date checked.

## 7. Safety and legal-adjacent content

- **Asbestos:** if mentioned, say only that suspected asbestos-containing material must not be disturbed and needs a specialist survey and specialist removal, and that it is classed as hazardous C&D waste [O-1]. The business does not claim to remove it unless the owner provides the permit.
- **Structural work:** never advise readers to remove walls themselves. Say that load-bearing assessment and approvals come first.
- **Tenancy and approvals:** describe what sources say; recommend checking with the landlord, building management or authority. This is not legal advice. Add a line: "This guide is general information, not legal advice."

## 8. Images

| Rule | Detail |
| --- | --- |
| Real over stock | Prefer owner photos of real jobs. Stock or generated images must never be captioned as the business's work |
| File names | New, descriptive names (`/media` is cached long-term): e.g. `tile-removal-bathroom-jlt-2026-11.jpg` |
| Alt text | Describe what's visible in 1 sentence; no keyword lists. Decorative images get `alt=""` |
| Size | Supply at least 1200 px wide; `next/image` handles formats |
| Consent | No identifiable people, number plates or client names without permission |

## 9. Authorship and dates (E-E-A-T)

- **Byline:** once the owner names a real author or reviewer, show "Written by {name}, {role}" and link to `/about`. Until then, the organisation is the author. **Never invent a person** [O-12].
- **Dates:** `publishedAt` = the real first publication date (owner). `updatedAt` only when content materially changes. Never refresh dates to look fresh [O-12].
- **How it was made:** if AI tools assist drafting, a human with knowledge of the work must review every fact. Disclose AI assistance where readers would reasonably expect to know [O-12].

## 10. Accessibility and formatting

- One H1; H2 and H3 in order; descriptive link text; lists for steps; tables with header rows.
- Avoid walls of text: paragraphs of 2–4 sentences.
- Every page ends with a way to act (the existing CTA component).

## 11. Pre-writing checklist (copy into each brief)

- [ ] Registry row exists in `14` with status `BRIEFED`; primary keyword unique in `08`.
- [ ] Intent confirmed (`06`); the sibling pages it must not overlap are listed.
- [ ] Sources listed (`03` IDs) and re-checked dates noted.
- [ ] Owner facts needed are listed, and received if the piece depends on them.
- [ ] Pillar and sibling links planned (`10` §4).
- [ ] Images identified (real or clearly generic).
