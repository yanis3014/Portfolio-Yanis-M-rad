'use client';

import Image from 'next/image';
import Link from 'next/link';
import ContactBand from './ContactBand';
import { fill, useLocale } from '@/contexts/LocaleContext';
import { findProject, projects } from '@/data/projects';

export default function ProjectView({ slug }: { slug: string }) {
  const { locale, m } = useLocale();
  const project = findProject(slug)!;
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const isNonogram = slug === 'nonogram-constraint-solver';
  const images = Array.from({ length: project.images }, (_, i) => i + 1);

  return (
    <>
      <article className="wrap py-10 sm:py-14">
        <Link href="/projects" className="anchor inline-flex min-h-11 items-center">
          {m.project.back}
        </Link>
        <h1 className="mt-4">{project.name}</h1>
        <p className="mt-5 max-w-[46ch] text-xl leading-relaxed text-soft">{project.summary[locale]}</p>
        <div className="mt-7 flex flex-wrap gap-3">
          {project.demo && (
            <a href={project.demo.url} className="btn-ink">
              {project.demo.label[locale]}
            </a>
          )}
          {isNonogram && (
            <Link href="/#labo" className="btn-ink">
              {m.project.tryLab}
            </Link>
          )}
          {project.github && (
            <a href={project.github} className="btn border border-ink hover:bg-ink hover:text-paper">
              {m.project.code}
            </a>
          )}
        </div>

        {!isNonogram && <Shot slug={slug} n={1} name={project.name} priority className="mt-12" />}

        <div className="mt-14 grid gap-x-14 gap-y-10 md:grid-cols-[5fr_7fr]">
          <section>
            <h2 className="text-2xl sm:text-3xl">{m.project.need}</h2>
            <p className="mt-4 max-w-[56ch]">{project.need[locale]}</p>
          </section>
          <section>
            <h2 className="text-2xl sm:text-3xl">{m.project.work}</h2>
            <ul className="mt-2">
              {project.work.map((item) => (
                <li key={item.fr} className="border-b border-line py-3 last:border-0">
                  {item[locale]}
                </li>
              ))}
            </ul>
            <h3 className="mt-6 text-base">{m.project.technologies}</h3>
            <p className="mt-1 text-soft">{project.technologies.join(', ')}</p>
          </section>
        </div>

        <div className={`mt-14 grid gap-8 ${isNonogram ? 'sm:grid-cols-3' : 'md:grid-cols-2'}`}>
          {images.slice(isNonogram ? 0 : 1).map((n) => (
            <Shot key={n} slug={slug} n={n} name={project.name} contain={isNonogram} />
          ))}
        </div>

        <p className="mt-16 border-t border-line pt-8">
          <span className="block text-soft">{m.project.next}</span>
          <Link href={`/projects/${next.slug}`} className="font-display text-3xl font-extrabold hover:text-link">
            {next.name}
          </Link>
        </p>
      </article>
      <ContactBand />
    </>
  );
}

function Shot({
  slug,
  n,
  name,
  priority,
  contain,
  className = '',
}: {
  slug: string;
  n: number;
  name: string;
  priority?: boolean;
  contain?: boolean;
  className?: string;
}) {
  const { m } = useLocale();
  return (
    <div className={`relative overflow-hidden border border-line bg-white ${contain ? 'aspect-square' : 'aspect-[16/10]'} ${className}`}>
      <Image
        src={`/work/${slug}/${n}.webp`}
        alt={fill(m.project.image, { name, n })}
        fill
        priority={priority}
        sizes={priority ? '(min-width: 1248px) 1184px, 100vw' : '(min-width: 1248px) 580px, (min-width: 768px) 50vw, 100vw'}
        className={contain ? 'object-contain p-5' : 'object-cover object-top'}
      />
    </div>
  );
}
