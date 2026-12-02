'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { site, telHref, whatsappHref } from '@/lib/site';
import { ChatIcon, PhoneIcon } from './Blocks';

const links = [
  { href: '/services', label: 'Services' },
  { href: '/areas', label: 'Areas' },
  { href: '/about', label: 'About' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
];

export default function Header() {
  const pathname = usePathname() || '/';
  const [open, setOpen] = useState(false);
  const btnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => setOpen(false), [pathname]);

  // Escape closes the mobile menu and returns focus to the toggle.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        btnRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const current = (href: string) => (pathname === href || pathname.startsWith(href + '/') ? 'page' : undefined);

  return (
    <header className="site-header">
      <div className="wrap bar">
        <Link href="/" aria-label={`${site.name}, home`} style={{ textDecoration: 'none' }}>
          {/* Approved primary lockup, used unaltered. Plain <img> keeps the SVG exactly as supplied. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="logo" src="/brand/logo.svg" alt={site.name} width={289} height={84} />
        </Link>
        <nav className="nav nav-desk" aria-label="Main">
          {links.map((l) => (
            <Link key={l.href} href={l.href} aria-current={current(l.href)}>
              {l.label}
            </Link>
          ))}
          <a className="btn" href={telHref} style={{ marginLeft: 12 }}>
            <PhoneIcon />
            <span className="hide-t">{site.phone}</span>
            <span className="show-t">Call</span>
          </a>
        </nav>
        <button
          ref={btnRef}
          className="btn-line menu-btn"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>
      {open && (
        <nav id="mobile-menu" className="nav mobile-menu" aria-label="Main">
          <div className="wrap">
            <Link href="/" aria-current={pathname === '/' ? 'page' : undefined}>
              Home
            </Link>
            {links.map((l) => (
              <Link key={l.href} href={l.href} aria-current={current(l.href)}>
                {l.label}
              </Link>
            ))}
            <a className="btn" href={telHref}>
              <PhoneIcon />
              Call {site.phone}
            </a>
            <a className="btn-line" href={whatsappHref()} target="_blank" rel="noopener noreferrer">
              <ChatIcon />
              WhatsApp<span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
