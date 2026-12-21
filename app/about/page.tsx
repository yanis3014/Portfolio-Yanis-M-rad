import type { Metadata } from 'next';
import AboutView from '@/components/AboutView';

export const metadata: Metadata = {
  title: 'À propos',
  description: 'Yanis M’rad, élève ingénieur en informatique à Polytech Nice Sophia et développeur indépendant.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return <AboutView />;
}
