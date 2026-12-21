'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useLocale } from '@/contexts/LocaleContext';
import type { Project } from '@/data/projects';

export default function ProjectPreview({
  project,
  sizes,
  priority = false,
  heading: Heading = 'h3',
}: {
  project: Project;
  sizes: string;
  priority?: boolean;
  heading?: 'h2' | 'h3';
}) {
  const { locale } = useLocale();
  return (
    <article className="group relative">
      <div className="relative aspect-[16/10] overflow-hidden border border-line bg-white">
        <Image
          src={`/work/${project.slug}/1.webp`}
          alt=""
          fill
          sizes={sizes}
          priority={priority}
          className={project.slug === 'nonogram-constraint-solver' ? 'object-contain p-6' : 'object-cover object-top'}
        />
      </div>
      <Heading className="mt-4 font-display text-2xl font-bold leading-tight">
        <Link href={`/projects/${project.slug}`} className="group-hover:text-link after:absolute after:inset-0">
          {project.name}
        </Link>
      </Heading>
      <p className="mt-1.5 max-w-[52ch] text-soft">{project.summary[locale]}</p>
    </article>
  );
}
