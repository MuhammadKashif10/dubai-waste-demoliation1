import Image from 'next/image';
import JsonLd from '@/components/JsonLd';
import AreaFinder from '@/components/AreaFinder';
import { Breadcrumbs, EnquiryBand } from '@/components/Blocks';
import { areaGroups, areas } from '@/lib/areas';
import { breadcrumbLd, itemListLd, pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Areas We Cover in Dubai',
  description: `Demolition, removal and waste services in ${areas.length} areas of Dubai, from Deira and Business Bay to Dubai Marina, the villa communities and Jebel Ali.`,
  path: '/areas',
  image: '/media/about-wide.jpg',
});

export default function AreasPage() {
  const grouped = areaGroups.map((g) => ({ name: g, areas: areas.filter((a) => a.group === g).map((a) => ({ name: a.name, slug: a.slug })) }));
  return (
    <main className="ruled">
      <JsonLd
        data={[
          breadcrumbLd([
            { name: 'Home', path: '/' },
            { name: 'Areas', path: '/areas' },
          ]),
          itemListLd('Areas we cover in Dubai', areas.map((a) => ({ name: a.name, path: `/areas/${a.slug}` }))),
        ]}
      />
      <div className="wrap" style={{ paddingTop: 28 }}>
        <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Areas' }]} />
      </div>
      <section className="sec" aria-labelledby="ar-h" style={{ paddingTop: 72, paddingBottom: 56 }}>
        <div className="wrap grid" style={{ rowGap: 24, alignItems: 'end' }}>
          <h1 id="ar-h" className="disp h-xl tf" style={{ gridColumn: '1 / span 6' }}>
            Areas we cover in Dubai
          </h1>
          <p className="tf" style={{ gridColumn: '7 / span 5', fontSize: 20 }}>
            We work across all of Dubai. Each area page explains what to plan for there, from tower permits and lift bookings to community access rules. If your area is not listed, call or WhatsApp anyway.
          </p>
        </div>
      </section>
      <div className="wrap" style={{ paddingBottom: 64 }}>
        <Image className="ph band" src="/media/about-wide.jpg" alt="Dubai skyline at dawn seen across a cleared, level site" width={1376} height={768} sizes="100vw" priority />
        {/* All area links are rendered in the HTML; the finder only filters them in the browser. */}
        <AreaFinder groups={grouped} />
      </div>
      <EnquiryBand heading="Working somewhere else in Dubai?" text="Tell us where the project is and what needs doing. Photos on WhatsApp are the quickest way to show the job." />
    </main>
  );
}
