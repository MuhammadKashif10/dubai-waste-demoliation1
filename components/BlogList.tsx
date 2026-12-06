'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { categories, formatDate, readingMinutes, type Post } from '@/lib/posts';

export default function BlogList({ posts }: { posts: Post[] }) {
  const [cat, setCat] = useState<string>('All');
  const list = cat === 'All' ? posts : posts.filter((p) => p.category === cat);

  return (
    <>
      <div role="group" aria-label="Filter articles by topic" style={{ display: 'flex', flexWrap: 'wrap', gap: 10, paddingBottom: 40 }}>
        {['All', ...categories].map((c) => (
          <button key={c} className="chip" type="button" aria-pressed={c === cat} onClick={() => setCat(c)}>
            {c}
          </button>
        ))}
      </div>
      <p className="small" aria-live="polite" style={{ margin: '0 0 20px' }}>
        {list.length} {list.length === 1 ? 'article' : 'articles'}
      </p>
      <ul className="blog-cards">
        {list.map((p, i) => (
          <li key={p.slug}>
            <Link className="plain blog-card" href={`/blog/${p.slug}`}>
              <Image
                className="ph r-3-2"
                src={p.image}
                alt={p.imageAlt}
                width={800}
                height={533}
                sizes="(max-width: 600px) 100vw, (max-width: 1023px) 50vw, 33vw"
                priority={i < 3}
              />
              <span className="blog-card-body">
                <span className="blog-card-meta small">
                  <span className="blog-card-cat">{p.category}</span>
                  {p.publishedAt && <time dateTime={p.publishedAt}>{formatDate(p.publishedAt)}</time>}
                  <span>{readingMinutes(p)} min read</span>
                </span>
                <h2 className="t disp blog-card-title">{p.title}</h2>
                <span className="muted blog-card-excerpt">{p.excerpt}</span>
                <span className="blog-card-more">Read the article</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
