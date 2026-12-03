import Link from 'next/link';
import { notFound } from 'next/navigation';
import JsonLd from '@/components/JsonLd';
import { Breadcrumbs, ContactButtons } from '@/components/Blocks';
import { areas, getArea, getAreaGroup, nearbyAreas } from '@/lib/areas';
import { groups, servicesInGroup } from '@/lib/services';
import { breadcrumbLd, pageMetadata, serviceLd } from '@/lib/seo';
import { reviewedLabel, site } from '@/lib/site';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return areas.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const a = getArea(slug);
  if (!a) return {};
  return pageMetadata({
    title: `Demolition and Removal in ${a.name}, Dubai`,
    description: `Tile, marble and ceiling removal, strip-outs, demolition and waste collection in ${a.name}, Dubai. Call or WhatsApp ${site.phone}.`,
    path: `/areas/${a.slug}`,
    image: '/media/services-header.jpg',
  });
}

export default async function AreaPage({ params }: Props) {
  const { slug } = await params;
  const a = getArea(slug);
  if (!a) notFound();
  const path = `/areas/${a.slug}`;
  const near = nearbyAreas(a);
  const group = getAreaGroup(a.group);
  const waMessage = `Hello, I'd like to ask about a project in ${a.name}, Dubai.`;

  return (
    <main className="ruled">
      <JsonLd
        data={[
          serviceLd({
            name: `Demolition and removal services in ${a.name}`,
            summary: a.intro,
            path,
            image: '/media/services-header.jpg',
            areaName: a.name,
          }),
          breadcrumbLd([
            { name: 'Home', path: '/' },
            { name: 'Areas', path: '/areas' },
            { name: a.name, path },
          ]),
        ]}
      />
      <div className="wrap" style={{ paddingTop: 28 }}>
        <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Areas', href: '/areas' }, { name: a.name }]} />
      </div>
      <section className="sec" style={{ paddingTop: 64, paddingBottom: 56 }}>
        <div className="wrap grid" style={{ rowGap: 32, alignItems: 'end' }}>
          <div className="tf" style={{ gridColumn: '1 / span 7' }}>
            <p className="small" style={{ marginBottom: 16 }}>
              {a.group}
            </p>
            <h1 className="disp h-l" style={{ maxWidth: '12em' }}>
              Demolition and removal in {a.name}
            </h1>
          </div>
          <div className="tf" style={{ gridColumn: '8 / span 5' }}>
            <p className="answer">{a.intro}</p>
            <div style={{ marginTop: 28 }}>
              <ContactButtons message={waMessage} />
            </div>
          </div>
        </div>
      </section>
      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap grid" style={{ rowGap: 56 }}>
          <div className="tf" style={{ gridColumn: '1 / span 7' }}>
            {group && (
              <div style={{ borderTop: '1px solid var(--color-ink)', paddingTop: 24, marginBottom: 56 }}>
                <h2 className="disp h-s" style={{ marginBottom: 20 }}>
                  {group.planning.heading}
                </h2>
                <ul className="ticks">
                  {group.planning.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            )}
            <h2 className="disp h-s" style={{ marginBottom: 8 }}>
              Which services are available in {a.name}?
            </h2>
            <p className="muted" style={{ marginBottom: 20, maxWidth: '34em' }}>
              Every service is available for projects in {a.name}.
            </p>
            {groups.map((g) => (
              <div key={g.key} style={{ marginBottom: 24 }}>
                <h3 className="small" style={{ fontWeight: 600, margin: '0 0 4px' }}>
                  {g.label}
                </h3>
                <ul className="list closed">
                  {servicesInGroup(g.key).map((s) => (
                    <li key={s.slug}>
                      <Link className="plain" href={`/services/${s.slug}`} style={{ padding: '14px 0' }}>
                        <span className="t" style={{ fontWeight: 600 }}>
                          {s.name}
                        </span>
                        <span className="muted" style={{ display: 'block', fontSize: 16 }}>
                          {s.summary}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="prose">
              <h2>What should I tell you about a project in {a.name}?</h2>
              <ul>
                <li>The building or community name, and the floor or unit number if relevant</li>
                <li>What needs to come out, and what should stay</li>
                <li>Any building or community rules you already know about, such as permits, working hours or lift bookings</li>
                <li>Whether you also need the construction waste cleared</li>
                <li>Any date you are working to</li>
              </ul>
            </div>
            <p className="small muted" style={{ marginTop: 40 }}>
              Last reviewed {reviewedLabel}
            </p>
          </div>
          <aside className="tf" style={{ gridColumn: '9 / span 4', display: 'flex', flexDirection: 'column', gap: 48 }}>
            <div className="card">
              <h2 className="disp" style={{ fontSize: 28 }}>
                A project in {a.name}?
              </h2>
              <p className="muted" style={{ margin: '12px 0 24px', fontSize: 17 }}>
                Call or WhatsApp with the details and a few photos.
              </p>
              <ContactButtons message={waMessage} compact />
              <p style={{ marginTop: 16 }}>
                <Link href={`/contact?area=${a.slug}`} style={{ fontWeight: 600 }}>
                  Use the enquiry form
                </Link>
              </p>
            </div>
            <nav aria-labelledby="near-h" style={{ borderTop: '1px solid var(--color-ink)', paddingTop: 20 }}>
              <h2 id="near-h" style={{ fontSize: 17, fontWeight: 600, margin: '0 0 12px' }}>
                Nearby areas
              </h2>
              <ul className="list" style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 17 }}>
                {near.map((n) => (
                  <li key={n.slug} style={{ border: 0 }}>
                    <Link href={`/areas/${n.slug}`}>{n.name}</Link>
                  </li>
                ))}
              </ul>
              <p style={{ marginTop: 20 }}>
                <Link href="/areas" style={{ fontWeight: 600 }}>
                  All areas
                </Link>
              </p>
            </nav>
          </aside>
        </div>
      </section>
    </main>
  );
}
