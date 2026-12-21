import '@fontsource-variable/anybody/wdth.css';
import '@fontsource-variable/instrument-sans/index.css';
import '@fontsource-variable/martian-mono/wdth.css';
import '@/styles/globals.css';
import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import { ThemeProvider, themeScript } from '@/components/ThemeProvider';
import { LocaleProvider } from '@/contexts/LocaleContext';
import { site } from '@/lib/site';

const title = "Yanis M'rad, sites et logiciels pour tous les métiers";
const description =
  'Sites et applications pour les commerces, les associations et les entreprises, à Nice et à distance. Par Yanis M’rad, élève ingénieur en informatique à Polytech Nice Sophia.';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s | Yanis M'rad" },
  description,
  authors: [{ name: site.name, url: site.url }],
  alternates: { canonical: '/' },
  openGraph: { title, description, url: '/', siteName: site.name, type: 'website', locale: 'fr_FR', images: [{ url: '/og-image.png', width: 1200, height: 630 }] },
  twitter: { card: 'summary_large_image' },
  verification: { google: 'google-site-verification=GMNSESECTK92DWplkB8fhlad11QIWD6wD6gRg7btlHQ' },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#eef1f8' },
    { media: '(prefers-color-scheme: dark)', color: '#0b0f2e' },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <LocaleProvider>
          <ThemeProvider>
            <Navbar />
            <main id="contenu">{children}</main>
            <Footer />
          </ThemeProvider>
        </LocaleProvider>
      </body>
    </html>
  );
}
