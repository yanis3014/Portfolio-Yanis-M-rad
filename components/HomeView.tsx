'use client';

import Link from 'next/link';
import ContactBand from './ContactBand';
import HeroSolver from './HeroSolver';
import Lab from './Lab';
import ProjectPreview from './ProjectPreview';
import { useLocale } from '@/contexts/LocaleContext';
import { findProject } from '@/data/projects';
import type { Source } from '@/lib/solverSource';

const selection = ['thomas-bouilhol', 'labo-stock', 'grand-cafe-de-france', 'terrascape-azur'];

export default function HomeView(props: { sources: Source[]; wasmBytes: number }) {
  const { m } = useLocale();

  return (
    <>
      <section className="bg-outremer text-white">
        <div className="wrap grid items-center gap-x-16 gap-y-12 pb-16 pt-12 lg:grid-cols-[1.1fr_1fr] lg:pb-20 lg:pt-14">
          <div>
            <h1>{m.hero.title}</h1>
            <p className="mt-6 max-w-[46ch] text-lg text-white/90 sm:text-xl sm:leading-relaxed">{m.hero.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="btn-mimosa">
                {m.hero.contact}
              </Link>
              <a href="#realisations" className="btn-outline">
                {m.hero.projects}
              </a>
            </div>
          </div>
          <div className="mx-auto w-full max-w-[33rem] lg:mr-0">
            <HeroSolver />
          </div>
        </div>
      </section>

      <section id="realisations" className="wrap py-20 sm:py-28">
        <h2>{m.work.title}</h2>
        <div className="mt-10 grid gap-x-8 gap-y-14 md:grid-cols-12">
          {selection.map((slug, i) => {
            const wide = i === 0 || i === 3;
            return (
              <div key={slug} className={wide ? 'md:col-span-7' : 'md:col-span-5'}>
                <ProjectPreview
                  project={findProject(slug)!}
                  sizes={`(min-width: 1248px) ${wide ? 720 : 510}px, (min-width: 768px) ${wide ? 58 : 42}vw, 100vw`}
                />
              </div>
            );
          })}
        </div>
        <Link href="/projects" className="btn-ink mt-14">
          {m.work.all}
        </Link>
      </section>

      <section className="wrap pb-20 sm:pb-28">
        <h2 className="max-w-[16ch]">{m.services.title}</h2>
        <ul className="mt-10 border-t border-line">
          {m.services.items.map((service) => (
            <li key={service.title} className="grid gap-x-10 gap-y-2 border-b border-line py-7 md:grid-cols-[5fr_7fr]">
              <h3 className="max-w-[24ch]">{service.title}</h3>
              <div>
                <p className="max-w-[62ch]">{service.text}</p>
                <p className="mt-2 flex flex-wrap gap-x-5">
                  {service.projects.map((slug) => (
                    <Link key={slug} href={`/projects/${slug}`} className="anchor inline-flex min-h-9 items-center">
                      {findProject(slug)!.name}
                    </Link>
                  ))}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <Lab {...props} />

      <section className="wrap py-20 sm:py-28">
        <h2>{m.testimonials.title}</h2>
        <div className="mt-10 grid gap-x-14 gap-y-12 md:grid-cols-[7fr_5fr]">
          {m.testimonials.items.map(({ quote, name, role }) => (
            <figure key={name}>
              <blockquote className="text-xl leading-relaxed">
                <p>{quote}</p>
              </blockquote>
              <figcaption className="mt-5">
                <span className="block font-semibold">{name}</span>
                <span className="text-soft">{role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <ContactBand />
    </>
  );
}
