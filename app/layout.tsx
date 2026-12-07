import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingContact from '@/components/FloatingContact';
import JsonLd from '@/components/JsonLd';
import { site } from '@/lib/site';
import { organizationLd, websiteLd } from '@/lib/seo';
import './globals.css';

// Fonts are self-hosted (app/fonts, SIL Open Font License) so the build never depends on
// reaching Google Fonts. Latin subset, same weights as before.
const display = localFont({
  src: [{ path: './fonts/bodoni-moda-latin-500-normal.woff2', weight: '500', style: 'normal' }],
  display: 'swap',
  variable: '--font-display',
  fallback: ['Didot', 'Georgia', 'serif'],
});
const body = localFont({
  src: [
    { path: './fonts/source-sans-3-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: './fonts/source-sans-3-latin-600-normal.woff2', weight: '600', style: 'normal' },
  ],
  display: 'swap',
  variable: '--font-body',
  fallback: ['Segoe UI', 'sans-serif'],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `Demolition and Waste Services in Dubai | ${site.name}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: site.name,
    locale: site.locale,
    url: site.url,
    images: [{ url: site.ogImage, width: 1200, height: 630, alt: site.name }],
  },
  twitter: { card: 'summary_large_image' },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
  },
  formatDetection: { telephone: false, email: false, address: false },
  // Search Console / Bing verification: set the env vars in hosting (see .env.example); no code change needed.
  ...(process.env.GOOGLE_SITE_VERIFICATION || process.env.BING_SITE_VERIFICATION
    ? {
        verification: {
          ...(process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : {}),
          ...(process.env.BING_SITE_VERIFICATION ? { other: { 'msvalidate.01': process.env.BING_SITE_VERIFICATION } } : {}),
        },
      }
    : {}),
};

export const viewport: Viewport = {
  themeColor: '#FBFBFA',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <JsonLd data={[organizationLd(), websiteLd()]} />
        <Header />
        <div id="main" tabIndex={-1} style={{ outline: 'none' }}>
          {children}
        </div>
        <Footer />
        <FloatingContact />
      </body>
    </html>
  );
}
