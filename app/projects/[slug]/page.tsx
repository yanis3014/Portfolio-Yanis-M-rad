import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ProjectView from '@/components/ProjectView';
import { findProject, projects } from '@/data/projects';

type Props = { params: { slug: string } };

export const dynamicParams = false;

export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export function generateMetadata({ params }: Props): Metadata {
  const project = findProject(params.slug);
  if (!project) return {};
  return {
    title: project.name,
    description: project.summary.fr,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: project.name,
      description: project.summary.fr,
      url: `/projects/${project.slug}`,
      images: [`/work/${project.slug}/1.webp`],
    },
  };
}

export default function ProjectPage({ params }: Props) {
  if (!findProject(params.slug)) notFound();
  return <ProjectView slug={params.slug} />;
}
