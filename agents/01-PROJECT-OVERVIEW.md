# 01 · Project overview

_Source: `PROJECT-AUDIT.md` sections 1, 2, 4 and 6. Labels: [V] verified · [O] official source · [S] third-party · [U] unknown · [R] recommendation._

## 1. The business in one paragraph

**Dubai Demolition Waste** (dubaidemolitionwaste.com) is a lead-generation website for a demolition and removal business serving all of Dubai. It removes finishes (tiles, marble and granite, ceilings), demolishes structure (walls and partitions, roofs, interiors, part or all of a building), and collects, transports and disposes of the construction waste the work leaves behind. Its main selling point is one enquiry covering both the work and the waste. [V]

## 2. Facts that are fixed

| Fact | Value | Status |
| --- | --- | --- |
| Brand name | Dubai Demolition Waste | [V] `lib/site.ts` |
| Domain | `https://dubaidemolitionwaste.com` (apex; `www` and `http` redirect) | [V] |
| Phone and WhatsApp | **+971 55 765 1866** (`tel:+971557651866`, `wa.me/971557651866`) | [V] |
| Email | **None, by owner decision.** Never add one | [V] |
| Business model | Service-area business: no public address, no opening hours published | [V] |
| Service area | All of Dubai. 33 named areas in 5 groups | [V] |
| Language | English (`en`, `og:locale en_AE`) | [V] |
| Services | 8, in 3 groups (Removal, Demolition, Construction waste) | [V] |

## 3. Facts that are not known yet (never invent them)

| Unknown | Why it matters | Who provides it |
| --- | --- | --- |
| Legal entity name, trade licence and licence activities | E-E-A-T and trust; competitors lead with registrations [S] | Owner |
| Dubai Municipality waste collection and transport permit (WCTT) and vehicle registration, if held | The waste service: DM requires a licence for activity 3811004 and registered vehicles [O-1] | Owner |
| Demolition contractor registration (DM, DDA, Trakhees), if held | Demolition permits are requested by contractors [O-2] | Owner |
| Years trading, team, founder | About page and author bylines | Owner |
| Real project photos and case studies | First-hand experience, image search, AI citation | Owner |
| Prices, typical timings | Common buyer questions | Owner |
| Reviews and Google Business Profile | Local pack, AI answers | Owner (and customers) |
| Whether the enquiry webhook is set | Lead delivery | Owner |

[O-n] refers to the source IDs in `03-SOURCES.md`.

## 4. Niche and positioning

**Niche** [V]: removal and demolition work inside buildings and on structures in Dubai, plus clearing the resulting construction waste.

**Positioning** [R]: *"The specialist for taking things out: from one bathroom's tiles to a whole building, and the waste afterwards."* This positioning rests on facts the site can already support: the service list, the one-enquiry model and answer-first content. It needs no claims the owner hasn't supplied.

What the site is **not** [V]:
- Not a fit-out or renovation contractor (it does not install).
- Not a skip-hire or general waste company.
- Not a polishing or maintenance company.

These boundaries keep the keyword targeting clean (see `05`, `08`).

## 5. Target audiences

From the copy [V]. The relative value of each audience is [U] until analytics exist.

| Audience | Typical job | Main services | Where they are |
| --- | --- | --- | --- |
| Homeowners and tenants (apartments) | Bathroom or kitchen retile, opening a layout, ceiling replacement | Tile, marble, ceiling, wall and partition | Marina, JLT, Downtown, JVC, Deira, Bur Dubai, Karama |
| Villa owners | Floor replacement, internal wall changes, roof work before an extension, full villa demolition | Marble, tile, wall, roof, building | Jumeirah, Umm Suqeim, Palm, Arabian Ranches, Springs, Mirdif, DAMAC Hills, Dubai Hills |
| Office, shop and restaurant tenants | Strip-out for a new fit-out or a lease handback | Strip-out, ceiling, partition | Business Bay, DIFC, Downtown, Oud Metha, Al Barsha |
| Landlords and property managers | Returning units to an agreed condition; removing unapproved partitions | Strip-out, partition | Across the city |
| Fit-out and main contractors | Subcontracting the removal stage and the waste | All, especially strip-out and waste | Across the city |
| Industrial unit occupiers | Warehouse or workshop strip-outs | Strip-out, building, waste | Al Quoz, Jebel Ali, DIP, Ras Al Khor, Dubai South, Al Qusais |

## 6. Conversion model

- **Primary:** a phone call or a WhatsApp message (floating buttons on every page, header button, page CTAs). [V]
- **Secondary:** the enquiry form at `/contact`. It hands off to WhatsApp if no webhook is configured. [V]
- **Not measured** [V]: no analytics are installed. Recommendation 2 in the audit: add analytics with click events.

## 7. Owner constraints (binding)

1. Keep all 8 services as they are (decision recorded 2026-12-02).
2. **No new pages or services for construction debris, renovation waste, demolition waste or construction waste.** Waste content lives only on `/services/construction-waste-collection-transportation-disposal` and `/blog/planning-for-construction-waste`.
3. Light demolition and dismantling may be represented where relevant (inside the existing services).
4. No invented credentials, reviews, certifications, addresses or claims.
5. No email address anywhere.
6. Do not deploy to Vercel. The site is hosted on Hostinger and deploys from GitHub `main`.

## 8. Current state at a glance (2026-12-05) [V]

| Area | State |
| --- | --- |
| Pages | 53 indexable (1 home, 8 services, 33 areas, 6 posts, 5 hubs and utility pages) |
| Technical | Static Next.js 15, fast (Lighthouse mobile 97–98 locally), valid schema, unique metadata |
| Indexing | Search Console verified and the sitemap submitted (2026-12-03); IndexNow submitted |
| Visibility | Not yet appearing for test queries (new domain) |
| Biggest gaps | Off-site entity (GBP, reviews), first-hand proof, templated area pages, no analytics, thin and undated blog |

## 9. How the rest of this system uses this file

- `05`, `08`: the service list and the "is not" boundaries define what is in scope for keywords.
- `07`: the audiences and areas drive the service and location rules.
- `11`, `12`: the fixed facts and unknowns define what may be written and marked up.
