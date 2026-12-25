import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { preload } from 'react-dom';
import HeroVideo from '@/components/HeroVideo';
import LoopVideo from '@/components/LoopVideo';
import JsonLd from '@/components/JsonLd';
import { ContactButtons, EnquiryBand, FaqList, PostRow, Process, ServiceItem } from '@/components/Blocks';
import { generalFaqs, groups, servicesInGroup, services } from '@/lib/services';
import { posts } from '@/lib/posts';
import { itemListLd, pageMetadata } from '@/lib/seo';
import { site } from '@/lib/site';

// Title and H1 per agents/08 §5 (changed 2026-12-25; compare Search Console impressions after about 8 weeks, revert if no gain).
const homeTitle = 'Demolition Company in Dubai: Removal, Demolition and Waste';
const homeDescription = `Tile, marble and ceiling removal, strip-outs, wall, roof and building demolition, and construction waste collection in Dubai. Call or WhatsApp ${site.phone}.`;

// `absolute` stops the layout's title template from adding the brand a second time.
export const metadata: Metadata = {
  ...pageMetadata({ title: homeTitle, description: homeDescription, path: '/' }),
  title: { absolute: homeTitle },
};

const groupImages: Record<string, { src: string; alt: string; video?: { src: string; poster: string } }> = {
  removal: { src: '/media/home-removal.jpg', alt: 'Marble floor tiles partly lifted, showing the screed beneath' },
  demolition: {
    src: '/media/home-demolition.jpg',
    alt: 'Open interior after a partition wall has been removed',
    video: { src: '/videos/services/demolition-crew.mp4', poster: '/videos/services/demolition-crew-poster.webp' },
  },
  waste: {
    src: '/media/home-waste.jpg',
    alt: 'Cleared, level construction site with the Dubai skyline in the distance',
    video: { src: '/videos/services/waste-excavator-loading.mp4', poster: '/videos/services/waste-excavator-loading-poster.webp' },
  },
};

export default function HomePage() {
  preload('/videos/hero/demolition-hero-poster.webp', { as: 'image', fetchPriority: 'high' });

  return (
    <main>
      <JsonLd data={itemListLd('Services', services.map((s) => ({ name: s.name, path: `/services/${s.slug}` })))} />

      <section aria-labelledby="hero-h" style={{ overflow: 'hidden' }}>
        <div className="wrap grid">
          <div className="tf hero-copy" style={{ gridColumn: '1 / span 7' }}>
            <h1 id="hero-h" className="disp h-l" style={{ maxWidth: '13em' }}>
              Demolition company in Dubai for removal, demolition and waste
            </h1>
            <p className="lead" style={{ marginTop: 32 }}>
              Tile, marble and ceiling removal, interior strip-outs, wall, roof and building demolition, and collection of the construction waste once the work is done, for apartments, villas, offices and commercial buildings across Dubai.
            </p>
            <div style={{ marginTop: 40 }}>
              <ContactButtons />
            </div>
            <p style={{ marginTop: 20 }}>
              <Link href="/services" style={{ fontWeight: 600 }}>
                See the services
              </Link>
              <span className="muted" aria-hidden="true">
                {' '}·{' '}
              </span>
              <Link href="/contact" style={{ fontWeight: 600 }}>
                Send an enquiry
              </Link>
            </p>
          </div>
          <HeroVideo src="/videos/hero/demolition-hero-desktop.mp4" poster="/videos/hero/demolition-hero-poster.webp" />
        </div>
      </section>

      <section className="sec ruled" aria-labelledby="svc-h" style={{ paddingBottom: 64 }}>
        <div className="wrap">
          <div className="m-stack" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 16, marginBottom: 40 }}>
            <h2 id="svc-h" className="disp h-m">
              Services
            </h2>
            <Link href="/services" style={{ fontWeight: 600 }}>
              All services
            </Link>
          </div>
          {groups.map((g) => (
            <div key={g.key} className="grid" style={{ rowGap: 28, padding: '40px 0', borderTop: '1px solid var(--color-ink)' }}>
              <div className="tf" style={{ gridColumn: '1 / span 5' }}>
                {groupImages[g.key].video ? (
                  <LoopVideo className="r-3-2" src={groupImages[g.key].video!.src} poster={groupImages[g.key].video!.poster} />
                ) : (
                  <Image className="ph r-3-2" src={groupImages[g.key].src} alt={groupImages[g.key].alt} width={1200} height={800} sizes="(max-width: 1023px) 100vw, 40vw" />
                )}
              </div>
              <div className="tf" style={{ gridColumn: '7 / span 6' }}>
                <h3 className="disp h-s" style={{ marginBottom: 8 }}>
                  {g.label}
                </h3>
                <ul className="list">
                  {servicesInGroup(g.key).map((s) => (
                    <ServiceItem key={s.slug} service={s} size={19} />
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="sec statement">
        <div className="wrap grid" style={{ rowGap: 24 }}>
          <p className="tf" style={{ gridColumn: '1 / span 9', fontSize: 'clamp(24px, 2.6vw, 36px)', lineHeight: 1.35 }}>
            One enquiry can cover both sides of a job: the removal or demolition itself, and the construction waste it leaves behind.
          </p>
          <p className="tf" style={{ gridColumn: '1 / span 6' }}>
            <Link href="/about" style={{ fontWeight: 600 }}>
              About the work
            </Link>
          </p>
        </div>
      </section>

      <div className="sec" style={{ paddingBottom: 0 }}>
        <div className="wrap">
          <Process headingId="how-h" />
        </div>
      </div>

      <div className="sec">
        <div className="wrap grid" style={{ rowGap: 32 }}>
          <div className="tf" style={{ gridColumn: '1 / span 4' }}>
            <p className="muted" style={{ maxWidth: '18em' }}>
              Short answers to the questions people ask most before booking removal or demolition work in Dubai.
            </p>
          </div>
          <div className="tf" style={{ gridColumn: '5 / span 8' }}>
            <FaqList faqs={generalFaqs} headingId="faq-h" />
          </div>
        </div>
      </div>

      <section className="sec ruled" aria-labelledby="blog-h">
        <div className="wrap">
          <div className="m-stack" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 16, marginBottom: 40 }}>
            <h2 id="blog-h" className="disp h-m">
              From the blog
            </h2>
            <Link href="/blog" style={{ fontWeight: 600 }}>
              All articles
            </Link>
          </div>
          <ul className="list closed">
            {posts.slice(0, 3).map((p) => (
              <PostRow key={p.slug} post={p} />
            ))}
          </ul>
        </div>
      </section>

      <EnquiryBand />
    </main>
  );
}
