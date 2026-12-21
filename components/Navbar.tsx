'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import { useLocale } from '@/contexts/LocaleContext';
import { site } from '@/lib/site';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { locale, setLocale, m } = useLocale();
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);

  const links = [
    { href: '/projects', label: m.nav.projects },
    { href: '/#labo', label: m.nav.lab },
    { href: '/about', label: m.nav.about },
    { href: '/contact', label: m.nav.contact },
  ];
  const current = (href: string) => (pathname?.startsWith(href) ? ('page' as const) : undefined);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper">
      <a href="#contenu" className="btn-ink sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:z-50">
        {m.nav.skip}
      </a>
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex min-h-11 items-center gap-3 font-display text-lg font-extrabold">
          <Mark />
          {site.name}
        </Link>
        <div className="flex items-center gap-1">
          <nav aria-label={m.nav.main} className="mr-3 hidden gap-7 md:flex">
            {links.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                aria-current={current(href)}
                className="inline-flex min-h-11 items-center font-medium underline-offset-8 hover:text-link aria-[current]:underline aria-[current]:decoration-2"
              >
                {label}
              </Link>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => setLocale(locale === 'fr' ? 'en' : 'fr')}
            aria-label={m.language.label}
            className="min-h-11 px-2 font-medium hover:text-link"
          >
            {m.language.switch}
          </button>
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="menu"
            aria-label={open ? m.nav.close : m.nav.open}
            className="-mr-2 grid h-11 w-11 place-items-center md:hidden"
          >
            {open ? <X size={24} aria-hidden /> : <Menu size={24} aria-hidden />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="menu" aria-label={m.nav.main} className="wrap absolute inset-x-0 border-b border-line bg-paper pb-4 md:hidden">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              aria-current={current(href)}
              className="flex min-h-12 items-center border-t border-line text-lg font-medium first:border-0"
            >
              {label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

/** Un « Y » de cinq cases sur cinq, dans l'esprit des grilles du site. */
function Mark() {
  const cells = ['#...#', '#...#', '.#.#.', '..#..', '..#..'];
  return (
    <svg viewBox="0 0 5 5" width="24" height="24" aria-hidden="true" className="text-link">
      {cells.flatMap((row, y) =>
        [...row].map((cell, x) => (
          <rect key={`${x}${y}`} x={x + 0.05} y={y + 0.05} width="0.9" height="0.9" fill="currentColor" opacity={cell === '#' ? 1 : 0.15} />
        )),
      )}
    </svg>
  );
}
