'use client';

import Link from 'next/link';
import { useLocale } from '@/contexts/LocaleContext';

export default function NotFound() {
  const { m } = useLocale();
  return (
    <div className="wrap py-24 sm:py-32">
      <h1>{m.notFound.title}</h1>
      <p className="mt-5 max-w-[48ch] text-lg text-soft">{m.notFound.text}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className="btn-ink">
          {m.notFound.home}
        </Link>
        <Link href="/projects" className="btn border border-ink hover:bg-ink hover:text-paper">
          {m.work.all}
        </Link>
      </div>
    </div>
  );
}
