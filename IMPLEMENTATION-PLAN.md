# Implementation plan

Findings are referenced by their ID in `SEO-AUDIT.md`. Progress and blockers are tracked in `IMPLEMENTATION-STATUS.md`.

## Phase 1: SEO skills
- [x] Find a reliable `claude-seo` source (AgriciDaniel/claude-seo v2.7.1, MIT)
- [x] Review the content: Markdown only, no scripts or hooks in the selected skills
- [x] Install 11 core skills to the project's `.claude/skills/`
- [x] Confirm that Claude Code loads them (the skills appear in the session's skill list)

## Phase 2: Audit
- [x] Inventory the framework, routes, components, data and assets
- [x] Run the baseline type-check and production build
- [x] Run the dependency audit
- [x] Write `SEO-AUDIT.md`

## Phase 3: Business information (B1–B6)
- [ ] Single source of truth for contact details in `lib/site.ts` (phone, `tel:` and WhatsApp helpers)
- [ ] Remove the email address, `mailto:` links and email schema completely
- [ ] Phone and WhatsApp in the header, mobile menu, footer, contact page, CTA bands, service and area pages
- [ ] Sticky mobile call and WhatsApp bar
- [ ] Enquiry form: reply by Call or WhatsApp, `tel` input, WhatsApp hand-off when no webhook is configured

## Phase 4: SEO, AEO and GEO
- [ ] Organization schema: `telephone`, `contactPoint`, `areaServed` (city plus named areas), `hasOfferCatalog`
- [ ] Answer-first summaries on service and area pages (G1)
- [ ] Service FAQs, written as conversational queries (C2, C3)
- [ ] Home page FAQ section
- [ ] Unique area intros and guidance per property type (C1)
- [ ] Service pages link to popular areas (O1)
- [ ] Meta descriptions include a call-to-action (O2)
- [ ] `robots.txt` cleanup (T5) and a generated `/llms.txt` (G3)
- [ ] Keep `FAQPage` schema out (S4)

## Phase 5: Website improvements
- [ ] Responsive hero spacing (P1)
- [ ] Escape closes the mobile menu (A1)
- [ ] Expanded About page (C4)
- [ ] Apple touch icon (T6)
- [ ] Security headers (T4)

## Phase 6: Content accuracy
- [ ] Review all copy. No invented credentials, reviews, addresses, prices or timings.
- [ ] No new waste or debris pages created
- [ ] **Decision needed:** keep or remove the existing construction-waste service (see status file)
- [ ] **Owner:** blog publish dates, real project photos

## Phase 7: Production readiness
- [ ] ESLint flat config, working `npm run lint` (T1)
- [ ] Fix the workspace-root warning (T2)
- [ ] Clear the PostCSS advisory (T3)
- [ ] Type-check, lint and production build all pass
- [ ] Smoke-test every route on `next start` (status codes, metadata, JSON-LD parse, internal links)
- [ ] Test the form API (dev, production without webhook, honeypot)
- [ ] Clean up `README.md` (T7)

## Phase 8: Docs and commits
- [x] `SEO-AUDIT.md`, `IMPLEMENTATION-PLAN.md`, `IMPLEMENTATION-STATUS.md`
- [ ] Commit each phase with a meaningful message
