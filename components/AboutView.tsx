'use client';

import Image from 'next/image';
import ContactBand from './ContactBand';
import { useLocale } from '@/contexts/LocaleContext';

export default function AboutView() {
  const { m } = useLocale();
  return (
    <>
      <div className="wrap py-16 sm:py-20">
        <div className="grid gap-x-16 gap-y-10 md:grid-cols-[7fr_5fr] md:items-start">
          <div>
            <h1>{m.about.title}</h1>
            <div className="mt-7 max-w-[58ch] space-y-5 text-lg">
              <p>{m.about.p1}</p>
              <p>{m.about.p2}</p>
              <p>{m.about.p3}</p>
            </div>
            <a href="/documents/cv.pdf" download="CV Yanis M'rad.pdf" className="btn-ink mt-8">
              {m.about.cv}
            </a>
          </div>
          <Image
            src="/yanis.webp"
            alt={m.about.photo}
            width={1200}
            height={1600}
            priority
            sizes="(min-width: 768px) 38vw, 100vw"
            className="aspect-[4/5] w-full object-cover object-[50%_40%]"
          />
        </div>

        <section className="mt-20">
          <h2>{m.about.skillsTitle}</h2>
          <dl className="mt-8 border-t border-line">
            {m.about.skills.map(({ name, items }) => (
              <div key={name} className="grid gap-x-10 border-b border-line py-4 sm:grid-cols-[4fr_8fr]">
                <dt className="font-semibold">{name}</dt>
                <dd>{items}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-20">
          <h2>{m.about.journeyTitle}</h2>
          <ol className="mt-8 border-t border-line">
            {m.about.journey.map(({ date, title, text }) => (
              <li key={title} className="grid gap-x-10 gap-y-1 border-b border-line py-5 sm:grid-cols-[4fr_8fr]">
                <span className="text-soft">{date}</span>
                <div>
                  <h3>{title}</h3>
                  <p className="mt-1 text-soft">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </div>
      <ContactBand />
    </>
  );
}
