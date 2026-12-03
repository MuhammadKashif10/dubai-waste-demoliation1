import { site, telHref, whatsappHref } from '@/lib/site';

/** Floating round contact buttons on every page: call bottom-left, WhatsApp bottom-right (see .fab in globals.css). */
export default function FloatingContact() {
  return (
    <>
      <a className="fab fab-call" href={telHref} aria-label={`Call ${site.phone}`} title={`Call ${site.phone}`}>
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
          <path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2" strokeLinejoin="round" />
        </svg>
      </a>
      <a
        className="fab fab-wa"
        href={whatsappHref()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`WhatsApp ${site.phone} (opens in a new tab)`}
        title="Chat on WhatsApp"
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <path d="M3.6 20.4l1.2-4.3A8.6 8.6 0 1 1 8 19.3z" strokeLinejoin="round" />
          <path d="M9.2 8.1c.3-.3.7-.3.9 0l.8 1.4c.2.3.1.6-.1.9l-.5.5c.6 1.2 1.6 2.2 2.8 2.8l.5-.5c.3-.2.6-.3.9-.1l1.4.8c.3.2.3.6 0 .9l-.6.6c-.6.6-1.6.7-2.4.3a9.3 9.3 0 0 1-4.6-4.6c-.4-.8-.3-1.8.3-2.4z" fill="currentColor" stroke="none" />
        </svg>
      </a>
    </>
  );
}
