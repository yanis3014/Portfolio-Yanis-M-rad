'use client';

import Image from 'next/image';
import { useLocale } from '@/contexts/LocaleContext';
import { others, type Project } from '@/data/projects';

export default function Others({ onOpen }: { onOpen: (project: Project) => void }) {
  const { locale, m } = useLocale();
  return (
    <div className="relative bg-white py-20 sm:py-28">
      <h2 className="wrap">{m.projects.others}</h2>
      {/* Une rangée que l'on fait glisser sur téléphone, une grille sur grand écran. */}
      <ul className="mx-auto mt-10 flex max-w-[80rem] snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-5 px-5 pb-3 sm:scroll-px-8 sm:gap-7 sm:px-8 lg:grid lg:grid-cols-4 lg:overflow-visible">
        {others.map((project) => (
          <li key={project.slug} className="group relative w-[76vw] max-w-80 shrink-0 snap-start lg:w-auto lg:max-w-none">
            <div className="aspect-[4/3] overflow-hidden border border-line bg-white">
              <Image
                src={`/work/${project.slug}/1.webp`}
                alt=""
                width={800}
                height={600}
                sizes="320px"
                className={`h-full w-full transition-transform duration-700 ease-out group-hover:scale-105 ${
                  project.slug === 'nonogram-constraint-solver' ? 'object-contain p-5' : 'object-cover object-top'
                }`}
              />
            </div>
            <h3 className="mt-4 text-[1.4rem]">
              <button type="button" onClick={() => onOpen(project)} className="text-left after:absolute after:inset-0">
                {project.name}
              </button>
            </h3>
            <p className="mt-2 text-base text-soft">{project.summary[locale]}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
