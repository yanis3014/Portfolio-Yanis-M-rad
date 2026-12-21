'use client';

import { useLocale } from '@/contexts/LocaleContext';

export default function Testimonials() {
  const { m } = useLocale();
  return (
    <section className="wrap py-20 sm:py-28">
      <h2>{m.testimonials.title}</h2>
      <div className="mt-11 grid gap-x-16 gap-y-12 lg:grid-cols-2">
        {m.testimonials.items.map(({ quote, name, role }) => (
          <figure key={name}>
            <blockquote className="text-[1.3rem] font-medium leading-snug tracking-tight sm:text-[1.65rem]">
              <p>{quote}</p>
            </blockquote>
            <figcaption className="mt-6">
              <span className="block font-semibold">{name}</span>
              <span className="text-soft">{role}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
