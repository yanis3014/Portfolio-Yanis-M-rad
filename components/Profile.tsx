'use client';

import { useState } from 'react';
import { fill, useLocale } from '@/contexts/LocaleContext';
import { findProject, type Project } from '@/data/projects';

type Visitor = 'recruiter' | 'client';

export default function Profile({ onOpen }: { onOpen: (project: Project) => void }) {
  const { m } = useLocale();
  const [visitor, setVisitor] = useState<Visitor>('recruiter');

  return (
    <section id="profil" className="bg-mist py-20 sm:py-28">
      <div className="wrap">
        <div className="flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
          <h2>{m.profile.title}</h2>
          <div className="relative grid w-full max-w-md grid-cols-2 border border-ink bg-white">
            <span
              aria-hidden
              className={`absolute inset-y-0 left-0 w-1/2 bg-ink transition-transform duration-500 ease-[cubic-bezier(0.22,0.8,0.2,1)] ${
                visitor === 'client' ? 'translate-x-full' : ''
              }`}
            />
            {(['recruiter', 'client'] as const).map((id) => (
              <button
                key={id}
                type="button"
                aria-pressed={visitor === id}
                onClick={() => setVisitor(id)}
                className={`relative min-h-14 px-3 font-semibold transition-colors duration-300 ${visitor === id ? 'text-white' : ''}`}
              >
                {m.profile[id]}
              </button>
            ))}
          </div>
        </div>

        {visitor === 'recruiter' ? (
          <div key="recruiter" className="stagger mt-12 grid gap-x-16 gap-y-12 lg:grid-cols-[7fr_5fr]">
            <div>
              <p className="max-w-[46ch] text-xl leading-snug sm:text-2xl">{m.profile.intro}</p>
              <h3 className="mt-10 text-2xl">{m.profile.journeyTitle}</h3>
              <ol className="mt-4 border-t border-ink/20">
                {m.profile.journey.map(({ date, title, text }) => (
                  <li key={date + title} className="grid gap-x-6 border-b border-ink/20 py-4 sm:grid-cols-[9rem_1fr]">
                    <span className="text-soft">{date}</span>
                    <span>
                      <strong className="block font-semibold">{title}</strong>
                      {text}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
            <div className="bg-navy p-7 text-white sm:p-10 lg:self-end">
              <h3 className="text-2xl">{m.profile.skillsTitle}</h3>
              <dl className="mt-5 space-y-5">
                {m.profile.skills.map(({ name, items }) => (
                  <div key={name}>
                    <dt className="text-base text-[#cdd5e4]">{name}</dt>
                    <dd className="font-medium">{items}</dd>
                  </div>
                ))}
              </dl>
              <a href="/documents/cv.pdf" download="CV Yanis Mrad.pdf" className="btn mt-8 bg-white text-ink hover:bg-sand">
                {m.profile.cv}
              </a>
            </div>
          </div>
        ) : (
          <div key="client" className="mt-12">
            <p className="hero-text max-w-[46ch] text-xl leading-snug sm:text-2xl" style={{ animationDelay: '0ms' }}>
              {m.profile.clientIntro}
            </p>
            <div className="stagger mt-10 grid gap-5 lg:grid-cols-3">
              {m.profile.offers.map(({ title, text, example }, i) => {
                const project = findProject(example)!;
                return (
                  <div key={title} className={`flex flex-col p-7 text-white sm:p-9 ${['bg-olive', 'bg-teal', 'bg-navy'][i]}`}>
                    <h3 className="text-[1.75rem]">{title}</h3>
                    <p className="mt-4 lg:mb-10">{text}</p>
                    <button type="button" onClick={() => onOpen(project)} className="link mt-5 self-start text-left lg:mt-auto">
                      <span>{fill(m.profile.example, { name: project.name })}</span>
                    </button>
                  </div>
                );
              })}
            </div>
            <a href="#contact" className="btn-ink mt-9">
              {m.profile.describe}
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
