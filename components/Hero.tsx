'use client';

import Image from 'next/image';
import { useLocale } from '@/contexts/LocaleContext';

export default function Hero() {
  const { m } = useLocale();
  return (
    <section
      id="haut"
      className="grid scroll-mt-20 bg-sand text-[#241c10] md:min-h-[min(calc(100svh-var(--header)),54rem)] md:grid-cols-[46fr_54fr]"
    >
      <div className="hero-photo relative h-[40svh] min-h-64 overflow-hidden md:h-auto">
        <Image
          src="/yanis.webp"
          alt={m.hero.photo}
          fill
          priority
          sizes="(min-width: 768px) 46vw, 100vw"
          className="object-cover object-[35%_52%]"
        />
      </div>
      <div className="flex flex-col justify-center px-5 py-9 sm:px-8 md:py-12 md:px-[clamp(2rem,5vw,5.5rem)]">
        <h1 className="whitespace-nowrap text-[min(16vw,6rem)] leading-[0.92] tracking-[-0.05em] md:whitespace-normal md:text-[clamp(4.4rem,9.6vw,9.5rem)]">
          <span className="hero-line">
            <span style={{ animationDelay: '250ms' }}>Yanis</span>
          </span>{' '}
          <span className="hero-line">
            <span style={{ animationDelay: '350ms' }}>M’rad</span>
          </span>
        </h1>
        <div className="hero-text">
          <p className="mt-5 max-w-[32ch] md:mt-7 text-[1.35rem] font-medium leading-snug sm:text-2xl lg:text-[1.7rem]">{m.hero.role}</p>
          <p className="mt-4 text-[#54442a]">{m.hero.school}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#projets" className="btn-ink">
              {m.hero.projects}
            </a>
            <a href="#contact" className="btn-line">
              {m.hero.contact}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
