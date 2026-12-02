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
- [x] Single source of truth for contact details in `lib/site.ts` (phone, `tel:` and WhatsApp helpers)
- [x] Remove the email address, `mailto:` links and email schema completely
- [x] Phone and WhatsApp in the header, mobile menu, footer, contact page, CTA bands, service and area pages
- [x] Sticky mobile call and WhatsApp bar
- [x] Enquiry form: reply by Call or WhatsApp, `tel` input, WhatsApp hand-off when no webhook is configured

## Phase 4: SEO, AEO and GEO
- [x] Organization schema: `telephone`, `contactPoint`, `areaServed` (city plus named areas), `hasOfferCatalog`
- [x] Answer-first summaries on service and area pages (G1)
- [x] Service FAQs, written as conversational queries (C2, C3)
- [x] Home page FAQ section
- [x] Unique area intros and guidance per property type (C1)
- [x] Service pages link to popular areas (O1)
- [x] Meta descriptions include a call-to-action (O2)
- [x] `robots.txt` cleanup (T5) and a generated `/llms.txt` (G3)
- [x] Keep `FAQPage` schema out (S4)

## Phase 5: Website improvements
- [x] Responsive hero spacing (P1)
- [x] Escape closes the mobile menu (A1)
- [x] Expanded About page (C4)
- [x] Apple touch icon (T6)
- [x] Security headers (T4)

## Phase 5b: Follow-up improvements
- [x] Blog posts: answer-first "In short" summaries and a contact CTA
- [x] 404 page contact buttons
- [x] Remove the unused display font weight
- [x] PNG logo for structured data
- [x] Verification codes from env vars, plus `.env.example`

## Phase 6: Content accuracy
- [x] Review all copy. No invented credentials, reviews, addresses, prices or timings.
- [x] No new waste or debris pages created
- [ ] **Decision needed:** keep or remove the existing construction-waste service (see status file)
- [ ] **Owner:** blog publish dates, real project photos

## Phase 7: Production readiness
- [x] ESLint flat config, working `npm run lint` (T1)
- [x] Fix the workspace-root warning (T2)
- [x] Clear the PostCSS advisory (T3)
- [x] Type-check, lint and production build all pass
- [x] Smoke-test every route on `next start` (status codes, metadata, JSON-LD parse, internal links)
- [x] Test the form API (dev, production without webhook, honeypot)
- [x] Clean up `README.md` (T7)

## Phase 8: Docs and commits
- [x] `SEO-AUDIT.md`, `IMPLEMENTATION-PLAN.md`, `IMPLEMENTATION-STATUS.md`
- [x] Commit each phase with a meaningful message
