'use client';

import Image from 'next/image';
import { Fragment, useEffect, useRef } from 'react';
import { fill, useLocale } from '@/contexts/LocaleContext';
import { featured, type Project } from '@/data/projects';

const colors: Record<string, string> = {
  'thomas-bouilhol': 'bg-olive text-[#f5f2ea]',
  'labo-stock': 'bg-teal text-white',
  'grand-cafe-de-france': 'bg-navy text-white',
  'terrascape-azur': 'bg-sand text-[#241c10]',
};

const clamp = (value: number) => Math.min(1, Math.max(0, value));

/**
 * Les projets en grand. Une bande reste accrochée pendant que le site du client
 * défile dans son cadre, puis la suivante vient la recouvrir.
 */
export default function Bands({ onOpen }: { onOpen: (project: Project) => void }) {
  const { locale, m } = useLocale();
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = root.current;
    if (!container) return;
    const bands = [...container.querySelectorAll<HTMLElement>('.band')];
    const marks = [...container.querySelectorAll<HTMLElement>('[data-mark]')];
    let frame = 0;

    const update = () => {
      frame = 0;
      const height = window.innerHeight;
      const header = parseFloat(getComputedStyle(document.documentElement).fontSize) * 4;
      // On lit toutes les positions avant d'écrire, pour ne pas recalculer la page plusieurs fois.
      const tops = marks.map((mark) => mark.getBoundingClientRect().top);
      const heights = bands.map((band) => band.offsetHeight);
      bands.forEach((band, i) => {
        // Une bande plus haute que l'écran s'accroche par le bas : on peut la lire en entier.
        const stick = Math.min(header, height - heights[i]);
        const next = tops[i + 1];
        band.style.setProperty('--stick', `${stick}px`);
        band.style.setProperty('--read', clamp((stick - tops[i]) / (height * 0.78)).toFixed(4));
        band.style.setProperty('--cover', next === undefined ? '0' : clamp((height - next) / (height - header)).toFixed(4));
      });
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    const observer = new ResizeObserver(schedule);
    bands.forEach((band) => observer.observe(band));
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={root}>
      {featured.map((project, i) => (
        <Fragment key={project.slug}>
          <div data-mark id={project.slug} />
          <article className={`band flex items-center ${colors[project.slug]}`}>
            <div className="band-content wrap grid items-center gap-x-14 gap-y-7 py-10 md:grid-cols-12 md:py-14">
              <div className={`screen md:col-span-8 ${i % 2 ? 'md:order-2' : ''}`}>
                {project.page ? (
                  <Image
                    src={`/work/${project.slug}/page.webp`}
                    alt={fill(m.projects.screen, { name: project.name })}
                    width={project.page.width}
                    height={project.page.height}
                    sizes="(min-width: 1280px) 800px, (min-width: 768px) 64vw, 100vw"
                    className="screen-page"
                  />
                ) : (
                  <Image
                    src={`/work/${project.slug}/1.webp`}
                    alt={fill(m.projects.screen, { name: project.name })}
                    width={1600}
                    height={1000}
                    sizes="(min-width: 1280px) 800px, (min-width: 768px) 64vw, 100vw"
                    className="screen-still"
                  />
                )}
              </div>
              <div className="md:col-span-4">
                <h3 className="text-[clamp(2.3rem,4vw,3.4rem)] leading-none">{project.name}</h3>
                <p className="mt-4 max-w-[34ch] text-[1.15rem] leading-snug sm:text-xl">{project.summary[locale]}</p>
                <p className="mt-4 text-base opacity-80">
                  {project.kind[locale]}, {project.year}
                  <br />
                  {project.technologies.slice(0, 3).join(', ')}
                </p>
                <div className="mt-5 flex flex-wrap gap-x-7">
                  {project.demo && (
                    <a href={project.demo.url} className="link">
                      <span>{project.demo.label[locale]}</span>
                    </a>
                  )}
                  <button type="button" onClick={() => onOpen(project)} className="link">
                    <span>{m.projects.details}</span>
                  </button>
                </div>
              </div>
            </div>
          </article>
          <div aria-hidden className="band-hold" />
        </Fragment>
      ))}
    </div>
  );
}
