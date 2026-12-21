'use client';

import ContactBand from './ContactBand';
import ProjectPreview from './ProjectPreview';
import { useLocale } from '@/contexts/LocaleContext';
import { projects } from '@/data/projects';

export default function ProjectsView() {
  const { m } = useLocale();
  return (
    <>
      <div className="wrap py-16 sm:py-20">
        <h1>{m.projects.title}</h1>
        <p className="mt-5 max-w-[56ch] text-lg text-soft">{m.projects.intro}</p>
        <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2">
          {projects.map((project, i) => (
            <ProjectPreview
              key={project.slug}
              project={project}
              heading="h2"
              priority={i < 2}
              sizes="(min-width: 1248px) 610px, (min-width: 768px) 50vw, 100vw"
            />
          ))}
        </div>
      </div>
      <ContactBand />
    </>
  );
}
