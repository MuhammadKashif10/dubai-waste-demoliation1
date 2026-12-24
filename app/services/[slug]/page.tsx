import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import JsonLd from '@/components/JsonLd';
import { Breadcrumbs, ContactButtons, EnquiryBand, FaqList, Process } from '@/components/Blocks';
import { getService, groups, services } from '@/lib/services';
import { getArea, popularAreaSlugs } from '@/lib/areas';
import { breadcrumbLd, pageMetadata, serviceLd } from '@/lib/seo';
import { reviewedLabel, site } from '@/lib/site';
import { posts } from '@/lib/posts';
import { Inline } from '@/components/RichText';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return pageMetadata({
    title: `${s.shortName} in Dubai`,
    description: `${s.summary} Across Dubai. Call or WhatsApp ${site.phone}.`,
    path: `/services/${s.slug}`,
    image: s.image,
    imageAlt: s.imageAlt,
  });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const group = groups.find((g) => g.key === s.group)!;
  const related = s.related.map(getService).filter((x): x is NonNullable<typeof x> => Boolean(x));
  const popular = popularAreaSlugs.map(getArea).filter((x): x is NonNullable<typeof x> => Boolean(x));
  const path = `/services/${s.slug}`;
  const waMessage = `Hello, I'd like to ask about ${s.name.toLowerCase()} in Dubai.`;
  // Articles whose main service is this one, newest first; topped up with articles that list it as a related service.
  const byDate = (a: (typeof posts)[number], b: (typeof posts)[number]) => (b.publishedAt ?? '').localeCompare(a.publishedAt ?? '');
  const primary = posts.filter((p) => p.relatedServices[0] === s.slug).sort(byDate);
  const secondary = posts.filter((p) => p.relatedServices[0] !== s.slug && p.relatedServices.includes(s.slug)).sort(byDate);
  const guides = [...primary, ...secondary].slice(0, 8);

  return (
    <main className="ruled">
      <JsonLd
        data={[
          serviceLd({ name: s.name, summary: s.answer, path, image: s.image }),
          breadcrumbLd([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services' },
            { name: s.name, path },
          ]),
        ]}
      />
      <div className="wrap" style={{ paddingTop: 28 }}>
        <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Services', href: '/services' }, { name: s.name }]} />
      </div>
      <section className="sec" style={{ paddingTop: 64 }}>
        <div className="wrap grid" style={{ rowGap: 64 }}>
          <article className="tf" style={{ gridColumn: '1 / span 7' }}>
            <p className="small" style={{ marginBottom: 16 }}>
              {group.label}
            </p>
            <h1 className="disp h-l" style={{ maxWidth: '12em' }}>
              {s.h1 ?? s.name} in Dubai
            </h1>
            <p className="answer" style={{ marginTop: 32 }}>
              {s.answer}
            </p>
            <div style={{ marginTop: 32 }}>
              <ContactButtons message={waMessage} />
            </div>
            <Image className="ph r-4-3" src={s.image} alt={s.imageAlt} width={1200} height={900} sizes="(max-width: 1023px) 100vw, 55vw" priority style={{ marginTop: 48 }} />
            <div className="prose" style={{ marginTop: 24 }}>
              <h2>What does {s.shortName.toLowerCase()} involve?</h2>
              {s.body.map((p, i) => (
                <p key={i}>
                  <Inline text={p} />
                </p>
              ))}
              <h2>What can be included in the job?</h2>
            </div>
            <ul className="ticks" style={{ maxWidth: '38em' }}>
              {s.includes.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <div className="prose">
              <h2>What details help with a quote?</h2>
              <ul>
                {s.enquiry.map((e) => (
                  <li key={e}>{e}</li>
                ))}
              </ul>
            </div>
            <div style={{ marginTop: 64 }}>
              <Process />
            </div>
            <div style={{ marginTop: 64 }}>
              <FaqList faqs={s.faqs} headingId="faq-h" heading={`${s.shortName}: common questions`} />
            </div>
            {guides.length > 0 && (
              <nav aria-labelledby="guides-h" style={{ marginTop: 64 }}>
                <h2 id="guides-h" className="disp h-s" style={{ marginBottom: 16 }}>
                  Related guides
                </h2>
                <ul className="list closed">
                  {guides.map((g) => (
                    <li key={g.slug}>
                      <Link className="plain" href={`/blog/${g.slug}`} style={{ padding: '16px 0', display: 'block' }}>
                        <span className="t" style={{ fontWeight: 600, fontSize: 18 }}>
                          {g.title}
                        </span>
                        <span className="muted" style={{ display: 'block', marginTop: 4, fontSize: 16 }}>
                          {g.excerpt}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <p style={{ marginTop: 16 }}>
                  <Link href="/blog" style={{ fontWeight: 600 }}>
                    All guides
                  </Link>
                </p>
              </nav>
            )}
            <p className="small muted" style={{ marginTop: 40 }}>
              Last reviewed {reviewedLabel}
            </p>
          </article>
          <aside className="tf" style={{ gridColumn: '9 / span 4', display: 'flex', flexDirection: 'column', gap: 48 }}>
            <div className="card">
              <h2 className="disp" style={{ fontSize: 28 }}>
                Ask about this service
              </h2>
              <p className="muted" style={{ margin: '12px 0 24px', fontSize: 17 }}>
                Call or WhatsApp with the details. Photos help.
              </p>
              <ContactButtons message={waMessage} compact />
              <p style={{ marginTop: 16 }}>
                <Link href={`/contact?service=${s.slug}`} style={{ fontWeight: 600 }}>
                  Use the enquiry form
                </Link>
              </p>
            </div>
            <nav aria-labelledby="rel-h">
              <h2 id="rel-h" style={{ fontSize: 17, fontWeight: 600, margin: '0 0 8px' }}>
                Related services
              </h2>
              <ul className="list closed">
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link className="plain" href={`/services/${r.slug}`} style={{ padding: '16px 0' }}>
                      <span className="t" style={{ fontWeight: 600, fontSize: 17 }}>
                        {r.name}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-labelledby="pa-h">
              <h2 id="pa-h" style={{ fontSize: 17, fontWeight: 600, margin: '0 0 12px' }}>
                Popular areas
              </h2>
              <ul className="list" style={{ display: 'flex', flexWrap: 'wrap', gap: '8px 20px', fontSize: 17 }}>
                {popular.map((a) => (
                  <li key={a.slug} style={{ border: 0 }}>
                    <Link href={`/areas/${a.slug}`}>{a.name}</Link>
                  </li>
                ))}
              </ul>
              <p style={{ marginTop: 16 }}>
                <Link href="/areas" style={{ fontWeight: 600 }}>
                  All areas we cover in Dubai
                </Link>
              </p>
            </nav>
          </aside>
        </div>
      </section>
      <EnquiryBand heading={`Need ${s.shortName.toLowerCase()}?`} message={waMessage} />
    </main>
  );
}
