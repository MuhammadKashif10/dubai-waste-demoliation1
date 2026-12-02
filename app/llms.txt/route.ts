import { site, absoluteUrl } from '@/lib/site';
import { services } from '@/lib/services';
import { areaGroups } from '@/lib/areas';
import { posts } from '@/lib/posts';

// Plain-text summary for AI tools (llmstxt.org format). Google Search ignores this file;
// it is low-cost optionality for other assistants. Generated from the same data as the pages.
export const dynamic = 'force-static';

export function GET() {
  const lines = [
    `# ${site.name}`,
    '',
    `> ${site.description} Service area: all of ${site.city}, ${site.country}. Phone and WhatsApp: ${site.phone}.`,
    '',
    '## Services',
    ...services.map((s) => `- [${s.name}](${absoluteUrl(`/services/${s.slug}`)}): ${s.summary}`),
    '',
    '## Areas',
    `- [Areas we cover in Dubai](${absoluteUrl('/areas')}): ${areaGroups.join(', ')}`,
    '',
    '## Guides',
    ...posts.map((p) => `- [${p.title}](${absoluteUrl(`/blog/${p.slug}`)}): ${p.excerpt}`),
    '',
    '## Contact',
    `- [Contact](${absoluteUrl('/contact')}): call or WhatsApp ${site.phone}`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
