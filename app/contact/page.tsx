import Image from 'next/image';
import Link from 'next/link';
import { Suspense } from 'react';
import JsonLd from '@/components/JsonLd';
import EnquiryForm from '@/components/EnquiryForm';
import { Breadcrumbs, ContactButtons } from '@/components/Blocks';
import { services } from '@/lib/services';
import { areas } from '@/lib/areas';
import { breadcrumbLd, pageMetadata } from '@/lib/seo';
import { site, telHref } from '@/lib/site';

export const metadata = pageMetadata({
  title: `Contact: Call or WhatsApp ${site.phone}`,
  description: `Call or WhatsApp ${site.phone} about demolition, removal or construction waste work in Dubai, or send the project details through the enquiry form.`,
  path: '/contact',
  image: '/media/contact.jpg',
});

export default function ContactPage() {
  return (
    <main className="ruled">
      <JsonLd
        data={[
          {
            '@context': 'https://schema.org',
            '@type': 'ContactPage',
            url: `${site.url}/contact`,
            name: `Contact ${site.name}`,
            about: { '@id': `${site.url}/#organization` },
          },
          breadcrumbLd([
            { name: 'Home', path: '/' },
            { name: 'Contact', path: '/contact' },
          ]),
        ]}
      />
      <div className="wrap" style={{ paddingTop: 28 }}>
        <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Contact' }]} />
      </div>
      <section className="sec" aria-labelledby="ct-h" style={{ paddingTop: 72 }}>
        <div className="wrap grid" style={{ rowGap: 48 }}>
          <div className="tf" style={{ gridColumn: '1 / span 5' }}>
            <h1 id="ct-h" className="disp h-l">
              Contact us about a demolition or removal job
            </h1>
            <p style={{ marginTop: 28, fontSize: 20, maxWidth: '24em' }}>
              The quickest way to reach us is by phone or WhatsApp. Photos of the job on WhatsApp help us understand it straight away.
            </p>
            <div style={{ marginTop: 32 }}>
              <ContactButtons />
            </div>
            <dl className="facts" style={{ marginTop: 40 }}>
              <dt>Phone and WhatsApp</dt>
              <dd>
                <a href={telHref}>{site.phone}</a>
              </dd>
              <dt>Service area</dt>
              <dd>
                All of {site.city}. <Link href="/areas">See the areas we cover</Link>
              </dd>
            </dl>
            <Image className="ph r-4-5 t-wide m-hide" src="/media/contact.jpg" alt="" width={896} height={1200} sizes="(max-width: 1023px) 100vw, 35vw" style={{ marginTop: 48 }} />
          </div>
          <div className="tf" style={{ gridColumn: '7 / span 6' }}>
            <h2 className="sub" style={{ marginBottom: 8 }}>
              Prefer to write it down?
            </h2>
            <p className="muted" style={{ marginBottom: 24 }}>
              Every field is optional, so share as much as is useful.
            </p>
            <Suspense>
              <EnquiryForm services={services.map((s) => ({ slug: s.slug, name: s.name }))} areas={areas.map((a) => ({ slug: a.slug, name: a.name }))} />
            </Suspense>
          </div>
        </div>
      </section>
    </main>
  );
}
