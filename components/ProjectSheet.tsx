'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef } from 'react';
import { fill, useLocale } from '@/contexts/LocaleContext';
import type { Project } from '@/data/projects';

/** Le détail d'un projet, dans un panneau qui glisse par-dessus la page. */
export default function ProjectSheet({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const { locale, m } = useLocale();
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (project) dialog.current?.showModal();
  }, [project]);

  const close = useCallback(() => {
    const element = dialog.current;
    if (!element?.open) return;
    element.classList.add('closing');
    const finish = () => {
      element.classList.remove('closing');
      element.close();
    };
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) finish();
    else setTimeout(finish, 250);
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-labelledby="sheet-title"
      onClose={onClose}
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
      onClick={(event) => event.target === event.currentTarget && close()}
      className="sheet bg-white p-0 text-ink"
    >
      {project && (
        <div className="min-h-full px-5 pb-14 sm:px-10">
          <div className="sticky top-0 z-10 -mx-5 flex justify-end bg-white px-5 sm:-mx-10 sm:px-10">
            <button type="button" onClick={close} className="link my-2">
              <span>{m.projects.close}</span>
            </button>
          </div>
          <h2 id="sheet-title" className="text-[clamp(2.2rem,7vw,3.4rem)]">
            {project.name}
          </h2>
          <p className="mt-4 max-w-[44ch] text-xl leading-snug">{project.summary[locale]}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            {project.demo && (
              <a href={project.demo.url} className="btn-ink">
                {project.demo.label[locale]}
              </a>
            )}
            {project.github && (
              <a href={project.github} className="btn-line">
                {m.projects.code}
              </a>
            )}
          </div>
          <h3 className="mt-10 text-2xl">{m.projects.need}</h3>
          <p className="mt-3 max-w-[60ch]">{project.need[locale]}</p>
          <h3 className="mt-8 text-2xl">{m.projects.work}</h3>
          <ul className="mt-2 max-w-[60ch]">
            {project.work.map((item) => (
              <li key={item.fr} className="border-b border-line py-3 last:border-0">
                {item[locale]}
              </li>
            ))}
          </ul>
          <h3 className="mt-6 text-2xl">{m.projects.technologies}</h3>
          <p className="mt-2">{project.technologies.join(', ')}</p>
          <div className="mt-10 grid gap-5">
            {Array.from({ length: project.images }, (_, i) => (
              <Image
                key={i}
                src={`/work/${project.slug}/${i + 1}.webp`}
                alt={fill(m.projects.image, { name: project.name, n: i + 1 })}
                width={1600}
                height={1000}
                sizes="(min-width: 736px) 656px, 100vw"
                className="h-auto w-full border border-line"
              />
            ))}
          </div>
        </div>
      )}
    </dialog>
  );
}
