'use client';

import Link from 'next/link';
import { useLocale } from '@/contexts/LocaleContext';

export default function NotFound() {
  const { m } = useLocale();
  return (
    <div className="wrap flex min-h-[70svh] flex-col justify-center py-20">
      <h1 className="text-[clamp(2.4rem,6vw,4.6rem)]">{m.notFound.title}</h1>
      <p className="mt-5 max-w-[46ch] text-xl">{m.notFound.text}</p>
      <Link href="/" className="btn-ink mt-8 self-start">
        {m.notFound.home}
      </Link>
    </div>
  );
}
