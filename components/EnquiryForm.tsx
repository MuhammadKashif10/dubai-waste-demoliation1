'use client';

import { useSearchParams } from 'next/navigation';
import { useRef, useState } from 'react';
import { site, telHref, whatsappHref } from '@/lib/site';

type Opt = { slug: string; name: string };
type Status = 'idle' | 'sending' | 'sent' | 'handoff' | 'error';

const ErrorIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" style={{ flex: 'none', marginTop: 2 }}>
    <path d="M10 2 18.5 17h-17z" strokeLinejoin="round" />
    <path d="M10 8v4M10 14.5v.5" />
  </svg>
);

const methodLabel: Record<string, string> = { call: 'Phone call', whatsapp: 'WhatsApp' };

/** Turns the form fields into a plain-text message for WhatsApp. */
function toMessage(d: Record<string, string>) {
  const lines = [
    'Hello, I have a project enquiry.',
    d.name && `Name: ${d.name}`,
    d.contact && `Phone: ${d.contact}`,
    d.method && `Reply by: ${methodLabel[d.method] ?? d.method}`,
    d.service && `Service: ${d.service}`,
    d.location && `Location: ${d.location}`,
    d.details && `Details: ${d.details}`,
  ];
  return lines.filter(Boolean).join('\n');
}

export default function EnquiryForm({ services, areas }: { services: Opt[]; areas: Opt[] }) {
  const params = useSearchParams();
  const preService = services.find((s) => s.slug === params.get('service'))?.name ?? '';
  const preArea = areas.find((a) => a.slug === params.get('area'))?.name ?? '';
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const resultRef = useRef<HTMLDivElement>(null);

  const focusResult = () => setTimeout(() => resultRef.current?.focus(), 0);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('sending');
    setError('');
    const data = Object.fromEntries(
      Array.from(new FormData(e.currentTarget).entries()).map(([k, v]) => [k, String(v).trim()]),
    ) as Record<string, string>;
    setMessage(toMessage(data));
    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string; fallback?: string };
      if (json.fallback === 'whatsapp') {
        // Online delivery is not set up: hand the same details over to WhatsApp instead.
        setStatus('handoff');
        focusResult();
        return;
      }
      if (!res.ok) throw new Error(json.error || 'The enquiry could not be sent.');
      setStatus('sent');
      focusResult();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'The enquiry could not be sent.');
      setStatus('error');
    }
  }

  if (status === 'sent' || status === 'handoff') {
    const sent = status === 'sent';
    return (
      <div ref={resultRef} tabIndex={-1} role="status" className="card" style={{ borderTop: '3px solid var(--color-steel)', padding: 'clamp(32px, 4vw, 56px)' }}>
        <h2 className="disp h-m">{sent ? 'Thank you.' : 'Almost there.'}</h2>
        <p style={{ marginTop: 16, fontSize: 19, maxWidth: '30em' }}>
          {sent
            ? 'Your enquiry has been sent with the details you shared.'
            : 'Send your enquiry on WhatsApp to finish. The message is already written with the details you entered, so you only need to press send.'}
        </p>
        {!sent && (
          <div className="contact-btns" style={{ marginTop: 28 }}>
            <a className="btn" href={whatsappHref(message)} target="_blank" rel="noopener noreferrer">
              Send on WhatsApp<span className="visually-hidden"> (opens in a new tab)</span>
            </a>
            <a className="btn-line" href={telHref}>
              Call {site.phone}
            </a>
          </div>
        )}
        <button className="btn-line" type="button" style={{ marginTop: 28 }} onClick={() => setStatus('idle')}>
          {sent ? 'Send another enquiry' : 'Back to the form'}
        </button>
      </div>
    );
  }

  return (
    <form className="form" aria-label="Project enquiry" onSubmit={onSubmit} noValidate>
      {status === 'error' && (
        <div className="form-error" role="alert">
          <ErrorIcon />
          <span>
            {error} You can also call or WhatsApp <a href={telHref}>{site.phone}</a>.
          </span>
        </div>
      )}
      <div className="field">
        <label htmlFor="f-name">Name</label>
        <input id="f-name" type="text" name="name" autoComplete="name" maxLength={120} />
      </div>
      <div className="field">
        <label htmlFor="f-contact">Your phone number</label>
        <span id="f-contact-hint" className="hint">
          So we can call you back or reply on WhatsApp.
        </span>
        <input id="f-contact" type="tel" name="contact" autoComplete="tel" inputMode="tel" aria-describedby="f-contact-hint" maxLength={40} />
      </div>
      <fieldset className="field">
        <legend>How should we reply?</legend>
        <div className="choices">
          <label className="choice">
            <input type="radio" name="method" value="call" />
            Phone call
          </label>
          <label className="choice">
            <input type="radio" name="method" value="whatsapp" />
            WhatsApp
          </label>
        </div>
      </fieldset>
      <div className="field">
        <label htmlFor="f-service">Service</label>
        <select id="f-service" name="service" defaultValue={preService}>
          <option value="">Choose a service</option>
          {services.map((s) => (
            <option key={s.slug} value={s.name}>
              {s.name}
            </option>
          ))}
          <option value="Not sure yet">Not sure yet</option>
        </select>
      </div>
      <div className="field">
        <label htmlFor="f-loc">Where in Dubai is the project?</label>
        <span id="f-loc-hint" className="hint">
          An area, community or building name is enough.
        </span>
        <input id="f-loc" type="text" name="location" aria-describedby="f-loc-hint" defaultValue={preArea} list="area-options" maxLength={160} />
        <datalist id="area-options">
          {areas.map((a) => (
            <option key={a.slug} value={a.name} />
          ))}
        </datalist>
      </div>
      <div className="field">
        <label htmlFor="f-details">About the project</label>
        <span id="f-details-hint" className="hint">
          For example the type of property, what comes out and what stays, whether you need the waste cleared, and any date you are working to.
        </span>
        <textarea id="f-details" name="details" aria-describedby="f-details-hint" maxLength={4000} />
      </div>
      {/* Spam trap: hidden from people, filled in by bots. */}
      <div className="hp" aria-hidden="true">
        <label htmlFor="f-company">Company</label>
        <input id="f-company" type="text" name="company" tabIndex={-1} autoComplete="off" />
      </div>
      <div>
        <button className="btn" type="submit" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Send enquiry'}
        </button>
      </div>
    </form>
  );
}
