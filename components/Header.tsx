'use client';

import { useEffect, useState } from 'react';
import { useLocale } from '@/contexts/LocaleContext';
import { site } from '@/lib/site';

export default function Header() {
  const { locale, setLocale, m } = useLocale();
  const [current, setCurrent] = useState('');

  const links = [
    { id: 'projets', label: m.nav.projects },
    { id: 'profil', label: m.nav.profile },
    { id: 'contact', label: m.nav.contact },
  ];

  // Souligne la partie de la page que l'on est en train de lire.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(({ target, isIntersecting }) =>
          setCurrent((previous) => (isIntersecting ? target.id : previous === target.id ? '' : previous)),
        ),
      { rootMargin: '-45% 0px -54% 0px' },
    );
    ['projets', 'profil', 'contact'].forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-40 h-[var(--header)] bg-white">
      <a href="#contenu" className="btn-ink sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2">
        {m.nav.skip}
      </a>
      <div className="wrap flex h-full items-center justify-between gap-3">
        <a href="/#haut" className="flex min-h-11 items-center whitespace-nowrap font-bold tracking-tight">
          {site.name}
        </a>
        <nav aria-label={m.nav.main} className="flex items-center gap-3.5 text-[0.95rem] sm:gap-8 sm:text-[1.0625rem]">
          {links.map(({ id, label }) => (
            <a
              key={id}
              href={`/#${id}`}
              aria-current={current === id ? 'true' : undefined}
              className="group flex min-h-11 items-center font-medium"
            >
              <span className="relative">
                {label}
                <span
                  aria-hidden
                  className="absolute inset-x-0 -bottom-1 h-[2px] origin-left scale-x-0 bg-current transition-transform duration-500 ease-out group-hover:scale-x-100 group-aria-[current]:scale-x-100"
                />
              </span>
            </a>
          ))}
          <button
            type="button"
            onClick={() => setLocale(locale === 'fr' ? 'en' : 'fr')}
            aria-label={m.language.label}
            className="min-h-11 px-1 font-medium text-soft hover:text-ink"
          >
            {m.language.switch}
          </button>
        </nav>
      </div>
    </header>
  );
}
