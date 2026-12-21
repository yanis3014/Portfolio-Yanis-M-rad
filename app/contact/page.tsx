import type { Metadata } from 'next';
import ContactView from '@/components/ContactView';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Parlez de votre projet de site ou d’application à Yanis M’rad.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return <ContactView />;
}
