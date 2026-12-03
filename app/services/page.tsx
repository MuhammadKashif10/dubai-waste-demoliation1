import Link from 'next/link';
import Image from 'next/image';
import JsonLd from '@/components/JsonLd';
import { Breadcrumbs, EnquiryBand } from '@/components/Blocks';
import { getService, groups, services, servicesInGroup } from '@/lib/services';
import { breadcrumbLd, itemListLd, pageMetadata } from '@/lib/seo';
import { site } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Demolition and Removal Services in Dubai',
  description:
    `Tile, marble and ceiling removal, wall, roof and building demolition, strip-outs and waste collection across Dubai. Call or WhatsApp ${site.phone}.`,
  path: '/services',
  image: '/media/services-header.jpg',
});

/** Plain-language situations mapped to the service that fits. Used for the "Which service do I need?" table. */
const chooser: { situation: string; slug: string }[] = [
  { situation: 'Old floor or wall tiles need to come up before retiling', slug: 'floor-and-wall-tile-removal' },
  { situation: 'Marble or granite is being replaced on floors, walls or stairs', slug: 'marble-and-granite-removal' },
  { situation: 'A gypsum or tile-and-grid false ceiling has to come down for a refit', slug: 'ceiling-and-false-ceiling-removal' },
  { situation: 'Internal walls or partitions are in the way of a new layout', slug: 'wall-and-partition-demolition' },
  { situation: 'A whole unit has to be cleared for a new fit-out or a lease handback', slug: 'interior-demolition-and-strip-out' },
  { situation: 'All or part of a roof is coming off, for example before an extension', slug: 'roof-demolition' },
  { situation: 'An extension, annex or the whole building is being taken down', slug: 'partial-and-complete-building-demolition' },
  { situation: 'Debris is left on site after demolition or removal work', slug: 'construction-waste-collection-transportation-disposal' },
];

export default function ServicesPage() {
  return (
    <main className="ruled">
      <JsonLd
        data={[
          breadcrumbLd([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services' },
          ]),
          itemListLd('Services', services.map((s) => ({ name: s.name, path: `/services/${s.slug}` }))),
        ]}
      />
      <div className="wrap" style={{ paddingTop: 28 }}>
        <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Services' }]} />
      </div>
      <section className="sec" aria-labelledby="svc-h" style={{ paddingTop: 72, paddingBottom: 72 }}>
        <div className="wrap grid" style={{ rowGap: 24, alignItems: 'end' }}>
          <h1 id="svc-h" className="disp h-xl tf" style={{ gridColumn: '1 / span 6' }}>
            Services in Dubai
          </h1>
          <p className="tf" style={{ gridColumn: '7 / span 5', fontSize: 20 }}>
            Eight services in Dubai, from removing a single finish to demolishing a building, plus clearing the construction waste afterwards.
          </p>
        </div>
      </section>
      <div className="wrap" style={{ paddingBottom: 72 }}>
        <Image className="ph band" src="/media/services-header.jpg" alt="Large empty concrete floor with rows of columns in soft daylight" width={1376} height={768} sizes="100vw" priority />
        <div style={{ height: 72 }} />
        {groups.map((g) => (
          <section key={g.key} className="grid group-block" aria-labelledby={`g-${g.key}`}>
            <h2 id={`g-${g.key}`} className="disp h-s tf" style={{ gridColumn: '1 / span 4', paddingTop: 18 }}>
              {g.label}
            </h2>
            <ul className="list tf" style={{ gridColumn: '5 / span 8' }}>
              {servicesInGroup(g.key).map((s) => (
                <li key={s.slug}>
                  <Link className="plain svc-thumb" href={`/services/${s.slug}`}>
                    <Image className="ph r-4-3" src={s.image} alt={s.imageAlt} width={400} height={300} sizes="200px" />
                    <span>
                      <span className="t sub" style={{ display: 'block', marginBottom: 6 }}>
                        {s.name}
                      </span>
                      <span className="muted" style={{ display: 'block', fontSize: 17 }}>
                        {s.summary}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <section className="sec" aria-labelledby="choose-h" style={{ paddingTop: 0 }}>
        <div className="wrap grid" style={{ rowGap: 24 }}>
          <div className="tf" style={{ gridColumn: '1 / span 4' }}>
            <h2 id="choose-h" className="disp h-s">
              Which service do I need?
            </h2>
            <p className="muted" style={{ marginTop: 16, fontSize: 17 }}>
              Find the situation closest to yours. Many jobs combine two or more services, and the waste can be cleared as part of any of them.
            </p>
          </div>
          <div className="tf table-wrap" style={{ gridColumn: '5 / span 8' }}>
            <table className="choose">
              <thead>
                <tr>
                  <th scope="col">If this is your situation</th>
                  <th scope="col">The service that fits</th>
                </tr>
              </thead>
              <tbody>
                {chooser.map((row) => {
                  const s = getService(row.slug);
                  return s ? (
                    <tr key={row.slug}>
                      <td>{row.situation}</td>
                      <td>
                        <Link href={`/services/${s.slug}`}>{s.name}</Link>
                      </td>
                    </tr>
                  ) : null;
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <EnquiryBand heading="Not sure which one you need?" text="Describe the job in your own words, or send a few photos on WhatsApp. The enquiry form also has a “Not sure yet” option." />
    </main>
  );
}
