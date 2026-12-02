# Dubai Demolition Waste: website

Next.js 15 (App Router, TypeScript) site for **dubaidemolitionwaste.com**, following the approved identity (Graphite / Blue Steel, Bodoni Moda + Source Sans 3) and the design on the Claude design canvas.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint     # ESLint (flat config)
npm run typecheck
npm run build && npm start
```

Requires Node 18.18 or newer (Node 20 or 22 recommended). Deploys as-is to Vercel, or to any host that runs Node.

## Contact details

The business is reached by **phone and WhatsApp only: +971 55 765 1866**. The number lives in one place, `lib/site.ts` (`phone`, `phoneE164`). The header, mobile menu, sticky mobile call bar, footer, CTA bands, service and area pages, `llms.txt` and the JSON-LD all read it from there. There is deliberately no email address anywhere on the site.

## Pages (53 statically generated URLs)

| URL | What it is |
| --- | --- |
| `/` | Home: opening video, services by group, blog teaser, enquiry |
| `/services` | All 8 services, grouped, with thumbnails |
| `/services/[slug]` | 8 service pages |
| `/areas` | 33 Dubai areas with a live "Find an area" filter |
| `/areas/[slug]` | 33 area pages |
| `/about` | About |
| `/contact` | Enquiry form (`?service=` and `?area=` pre-fill it) |
| `/blog` | Article list with topic filter |
| `/blog/[slug]` | 6 articles |
| `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest`, `/llms.txt`, `/apple-icon` | Generated |

All content lives in `lib/`: `site.ts` (business details), `services.ts`, `areas.ts`, `posts.ts`. Edit those files; the pages, sitemap and structured data update together.

## SEO built in

See `SEO-AUDIT.md`, `IMPLEMENTATION-PLAN.md` and `IMPLEMENTATION-STATUS.md` for the audit and the work done. The `claude-seo` skills used for it are in `.claude/skills/`.


- **Unique title, meta description and canonical URL** on every page (`lib/seo.ts → pageMetadata`). Titles follow `Keyword phrase in Dubai | Dubai Demolition Waste`.
- **Open Graph and Twitter cards** with a 1200×630 image (`public/og.jpg`) and per-page images.
- **Structured data (JSON-LD)**:
  - `HomeAndConstructionBusiness` + `WebSite` on every page (telephone, contact point, named service areas and a service catalogue; address and hours are added automatically once set in `lib/site.ts`). No `FAQPage` markup: Google retired that rich result in May 2026, and the FAQs are visible on the page instead.
  - `Service` on each service page and each area page (with `areaServed`)
  - `BreadcrumbList` on every inner page
  - `ItemList` for the services and areas indexes
  - `Blog` and `BlogPosting` for articles (`datePublished` only once a date is set)
  - `AboutPage`, `ContactPage`
- **XML sitemap** with every page, plus image entries for services and articles; **robots.txt** points to it and blocks `/api/`.
- **Static generation** for all service, area and blog pages (`generateStaticParams`, `dynamicParams = false`), so unknown slugs return a real 404.
- **Core Web Vitals**: `next/image` (AVIF/WebP, responsive `sizes`, priority on above-the-fold images), `next/font` (self-hosted, `display: swap`, no layout shift), a preloaded video poster, a 0.5 MB muted hero video, and long cache headers for `/media`.
- **Semantic, accessible HTML**: one `h1` per page, logical heading order, skip link, landmarks, breadcrumbs, visible focus states, labelled form fields, a pause control on the video, and reduced-motion support.
- **Internal linking**: services ↔ related services, areas ↔ nearby areas and all services, articles ↔ related services, plus a footer that links every service.
- **One host**: `www.` redirects permanently to the bare domain (`next.config.mjs`).

## Owner to-do before launch

These are deliberately left empty. Nothing invented is shown, and none of it goes into structured data until it is filled in.

1. **`lib/site.ts`**: the phone number is set. Add opening hours, an address (only if you want one shown publicly) and social or Google Business Profile URLs (`sameAs`) once they exist.
2. **Enquiry delivery (optional)**: set `ENQUIRY_WEBHOOK_URL` in your hosting environment (Zapier, Make, a CRM). Until then the form hands the visitor's details over to WhatsApp, with the message pre-filled, so enquiries still arrive.
3. **Areas (`lib/areas.ts`)**: every area now has its own factual intro and property-type guidance. Remove any area the business does not serve.
4. **Blog (`lib/posts.ts`)**: review or replace the six draft articles and set `publishedAt` dates.
5. **Service copy (`lib/services.ts`)**: descriptions are kept general; add confirmed detail (methods, typical jobs, what's included).
6. **Photography**: the current images and video are AI-generated mood imagery. `/media` is cached for a year, so give replacement photos **new file names**. Do not caption them as company projects; replace them with real project photos when available. Real photos with descriptive alt text help image search.
7. **Search Console and Bing Webmaster Tools**: verify the domain (set `GOOGLE_SITE_VERIFICATION` / `BING_SITE_VERIFICATION`, see `.env.example`), then submit `https://dubaidemolitionwaste.com/sitemap.xml`.
8. **Google Business Profile**: create or claim it with the same name, phone and address as the site. This matters most for "near me" and map results.
9. **Logo**: the approved SVG uses live text. Outline the wordmark for production and add a reversed version.
10. **Credentials**: add licences, approvals or certifications only with proof.

## Structure

```
app/
  layout.tsx            fonts, global metadata, Organization + WebSite JSON-LD
  page.tsx              home
  services/  areas/  blog/  about/  contact/
  api/enquiry/route.ts  form endpoint (validation, honeypot, webhook)
  sitemap.ts  robots.ts  manifest.ts  not-found.tsx  icon.svg
components/             Header, Footer, HeroVideo, EnquiryForm, AreaFinder, BlogList, Blocks, JsonLd
lib/                    site, services, areas, posts, seo
public/brand/logo.svg   approved primary lockup (unaltered)
public/media/           images and video
```
