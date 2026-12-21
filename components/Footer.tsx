'use client';

import { useLocale } from '@/contexts/LocaleContext';
import { site } from '@/lib/site';

export default function Footer() {
  const { m } = useLocale();
  const links = [
    { href: `mailto:${site.email}`, label: site.email },
    { href: site.github, label: 'GitHub' },
    { href: site.linkedin, label: 'LinkedIn' },
    { href: site.repository, label: m.footer.source },
  ];
  return (
    <footer className="wrap flex flex-col gap-4 py-10 md:flex-row md:items-center md:justify-between">
      <p className="text-soft">
        © {new Date().getFullYear()} {site.name}
      </p>
      <ul className="flex flex-wrap gap-x-7">
        {links.map(({ href, label }) => (
          <li key={href}>
            <a href={href} className="inline-flex min-h-11 items-center font-medium hover:text-link hover:underline">
              {label}
            </a>
          </li>
        ))}
      </ul>
    </footer>
  );
}
