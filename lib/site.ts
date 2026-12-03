export const site = {
  name: 'Dubai Demolition Waste',
  url: 'https://dubaidemolitionwaste.com',
  domain: 'dubaidemolitionwaste.com',
  description:
    'Demolition, removal and post-demolition construction-waste services in Dubai: tile, stone and ceiling removal, strip-outs, wall, roof and building demolition, and waste collection.',
  locale: 'en_AE',
  city: 'Dubai',
  country: 'United Arab Emirates',
  countryCode: 'AE',
  ogImage: '/og.jpg',

  // Business phone: the only public contact channel (call and WhatsApp).
  // Keep the display format and E.164 form in step if it ever changes.
  phone: '+971 55 765 1866',
  phoneE164: '+971557651866',

  // OWNER TO PROVIDE. Leave as null until confirmed; nothing is shown or added to
  // structured data while a value is null.
  address: null as null | {
    streetAddress: string;
    addressLocality: string;
    postalCode?: string;
  },
  openingHours: null as string[] | null, // e.g. ['Mo-Sa 08:00-18:00']
  /** Date the service and area copy was last reviewed. Update it whenever that copy is checked or changed. */
  contentReviewed: "2026-12-03",
  sameAs: [] as string[], // social and Google Business Profile URLs, once they exist
};

export function absoluteUrl(path = '/') {
  return new URL(path, site.url).toString();
}

/** `tel:` link in E.164 form (no spaces), e.g. tel:+971557651866 */
export const telHref = `tel:${site.phoneE164}`;

/** WhatsApp click-to-chat link. wa.me takes the number without "+" or spaces. */
export function whatsappHref(message = `Hello, I'd like to ask about a project in Dubai.`) {
  return `https://wa.me/${site.phoneE164.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;
}

/** "December 2026", for the visible "Last reviewed" line. */
export const reviewedLabel = new Date(`${site.contentReviewed}T00:00:00Z`).toLocaleDateString('en-GB', {
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});
