import { telHref, whatsappHref } from '@/lib/site';
import { ChatIcon, PhoneIcon } from './Blocks';

/** Fixed call and WhatsApp bar shown on small screens only (see .mobile-bar in globals.css). */
export default function MobileContactBar() {
  return (
    <div className="mobile-bar" role="region" aria-label="Quick contact">
      <a className="btn" href={telHref}>
        <PhoneIcon />
        Call
      </a>
      <a className="btn-line" href={whatsappHref()} target="_blank" rel="noopener noreferrer">
        <ChatIcon />
        WhatsApp<span className="visually-hidden"> (opens in a new tab)</span>
      </a>
    </div>
  );
}
