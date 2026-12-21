'use client';

import Link from 'next/link';
import { useLocale } from '@/contexts/LocaleContext';

export default function ContactBand() {
  const { m } = useLocale();
  return (
    <section className="bg-mimosa text-[rgb(14_20_60)]">
      <div className="wrap flex flex-col gap-8 py-16 sm:py-20 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="max-w-[18ch]">{m.cta.title}</h2>
          <p className="mt-4 max-w-[52ch] text-lg">{m.cta.text}</p>
        </div>
        <Link href="/contact" className="btn shrink-0 self-start bg-[rgb(14_20_60)] text-white hover:bg-outremer md:self-auto">
          {m.cta.contact}
        </Link>
      </div>
    </section>
  );
}
