import type { Metadata } from 'next';
import ProjectsView from '@/components/ProjectsView';

export const metadata: Metadata = {
  title: 'Réalisations',
  description:
    'Sites pour fleuriste, brasseries et entreprise de services, outil de stock, inscriptions, paiement mobile : les projets de Yanis M’rad.',
  alternates: { canonical: '/projects' },
};

export default function ProjectsPage() {
  return <ProjectsView />;
}
