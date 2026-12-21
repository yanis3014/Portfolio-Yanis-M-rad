import '@fontsource-variable/schibsted-grotesk';
import '@/styles/globals.css';
import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import Header from '@/components/Header';
import { LocaleProvider } from '@/contexts/LocaleContext';
import { site } from '@/lib/site';

const title = "Yanis M'rad, développeur web et logiciel à Nice";
const description =
  'Développeur, alternant chez Kyndryl et élève ingénieur à Polytech Nice Sophia. Sites et applications sur mesure pour les commerces, les associations et les entreprises.';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  authors: [{ name: site.name, url: site.url }],
  alternates: { canonical: '/' },
  openGraph: {
    title,
    description,
    url: '/',
    siteName: site.name,
    type: 'website',
    locale: 'fr_FR',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image' },
  verification: { google: 'google-site-verification=GMNSESECTK92DWplkB8fhlad11QIWD6wD6gRg7btlHQ' },
};

export const viewport: Viewport = { themeColor: '#ffffff' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <LocaleProvider>
          <Header />
          <main id="contenu">{children}</main>
        </LocaleProvider>
      </body>
    </html>
  );
}
