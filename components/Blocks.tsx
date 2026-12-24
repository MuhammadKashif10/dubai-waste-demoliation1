import Link from 'next/link';
import Image from 'next/image';
import type { Post } from '@/lib/posts';
import type { Faq, Service } from '@/lib/services';
import { site, telHref, whatsappHref } from '@/lib/site';
import { Inline } from '@/components/RichText';

export const PhoneIcon = () => (
  <svg className="ico" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2" strokeLinejoin="round" />
  </svg>
);

export const ChatIcon = () => (
  <svg className="ico" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <path d="M4 20l1.3-3.9A8.5 8.5 0 1 1 8 19z" strokeLinejoin="round" />
  </svg>
);

/** Call and WhatsApp buttons. The visible number doubles as the accessible name for the call link. */
export function ContactButtons({ message, compact = false }: { message?: string; compact?: boolean }) {
  return (
    <div className="contact-btns">
      <a className="btn" href={telHref}>
        <PhoneIcon />
        {compact ? 'Call' : `Call ${site.phone}`}
      </a>
      <a className="btn-line" href={whatsappHref(message)} target="_blank" rel="noopener noreferrer">
        <ChatIcon />
        WhatsApp<span className="visually-hidden"> (opens in a new tab)</span>
      </a>
    </div>
  );
}

export function EnquiryBand({
  heading = 'Planning a project?',
  text = 'Tell us what needs to come out, where the work is in Dubai, and whether you need the waste cleared afterwards. Photos on WhatsApp are the quickest way to show the job.',
  message,
}: {
  heading?: string;
  text?: string;
  message?: string;
}) {
  return (
    <section className="sec surface ruled" aria-labelledby="enq-h" style={{ paddingTop: 96, paddingBottom: 96 }}>
      <div className="wrap grid" style={{ rowGap: 24, alignItems: 'end' }}>
        <h2 id="enq-h" className="disp tf" style={{ gridColumn: '1 / span 6', fontSize: 'clamp(36px, 4vw, 56px)' }}>
          {heading}
        </h2>
        <div className="tf" style={{ gridColumn: '8 / span 5' }}>
          <p style={{ marginBottom: 28 }}>{text}</p>
          <ContactButtons message={message} />
          <p style={{ marginTop: 20 }}>
            <Link href="/contact" style={{ fontWeight: 600 }}>
              Or send the details through the enquiry form
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}

export function Breadcrumbs({ items }: { items: { name: string; href?: string }[] }) {
  return (
    <nav className="breadcrumb small" aria-label="Breadcrumb">
      <ol>
        {items.map((it, i) => (
          <li key={i} style={{ display: 'flex', gap: 8 }}>
            {i > 0 && <span aria-hidden="true">/</span>}
            {it.href ? (
              <Link href={it.href}>{it.name}</Link>
            ) : (
              <span aria-current={i === items.length - 1 ? 'page' : undefined}>{it.name}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Visible question-and-answer list. Uses native <details> so it works without JavaScript and stays crawlable. */
export function FaqList({ faqs, headingId, heading = 'Frequently asked questions', level = 'h2' }: { faqs: Faq[]; headingId: string; heading?: string; level?: 'h2' | 'h3' }) {
  const H = level;
  return (
    <section aria-labelledby={headingId} className="faq">
      <H id={headingId} className="disp h-s" style={{ marginBottom: 24 }}>
        {heading}
      </H>
      <div className="faq-list">
        {faqs.map((f, i) => (
          <details key={f.q} open={i === 0}>
            <summary>{f.q}</summary>
            <p>
              <Inline text={f.a} />
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}

const steps = [
  { t: 'Send the details', d: 'Call, WhatsApp or use the form. Say where the property is, what comes out, what stays, and send photos if you can.' },
  { t: 'Agree the scope', d: 'The work, any waste collection and the timing are agreed with you before anything starts.' },
  { t: 'Confirm building rules', d: 'Permits, permitted working hours, lift bookings and access set by the building, community or authority are confirmed before a date is fixed.' },
  { t: 'Work and clear-up', d: 'The removal or demolition is carried out and, if included, the waste is collected and taken away.' },
];

export function Process({ headingId = 'how-h' }: { headingId?: string }) {
  return (
    <section aria-labelledby={headingId}>
      <h2 id={headingId} className="disp h-s" style={{ marginBottom: 24 }}>
        How a job runs
      </h2>
      <ol className="steps">
        {steps.map((s, i) => (
          <li key={s.t}>
            <span className="step-n" aria-hidden="true">
              {String(i + 1).padStart(2, '0')}
            </span>
            <span>
              <strong>{s.t}</strong>
              <span className="muted" style={{ display: 'block', marginTop: 4, fontSize: 17 }}>
                {s.d}
              </span>
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function ServiceItem({ service, size = 20 }: { service: Service; size?: number }) {
  return (
    <li className="svc-item">
      <Link className="plain" href={`/services/${service.slug}`}>
        <span className="t" style={{ fontSize: size }}>
          {service.name}
        </span>
        <span className="muted" style={{ display: 'block', fontSize: 17 }}>
          {service.summary}
        </span>
      </Link>
    </li>
  );
}

export function PostRow({ post, headingLevel = 'h3' }: { post: Post; headingLevel?: 'h2' | 'h3' }) {
  const H = headingLevel;
  return (
    <li>
      <Link className="plain grid post-row" href={`/blog/${post.slug}`}>
        <span className="tf" style={{ gridColumn: '1 / span 3' }}>
          <Image className="ph r-3-2" src={post.image} alt={post.imageAlt} width={600} height={400} sizes="(max-width: 1023px) 100vw, 25vw" />
        </span>
        <span className="tf" style={{ gridColumn: '5 / span 7' }}>
          <span className="small" style={{ display: 'block', marginBottom: 8 }}>
            {post.category}
          </span>
          <H className="t disp post-title" style={{ margin: 0 }}>
            {post.title}
          </H>
          <span className="muted" style={{ display: 'block', marginTop: 8, fontSize: 17, maxWidth: '36em' }}>
            {post.excerpt}
          </span>
        </span>
      </Link>
    </li>
  );
}
