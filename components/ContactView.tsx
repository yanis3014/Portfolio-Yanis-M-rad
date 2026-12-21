'use client';

import { useState, type FormEvent } from 'react';
import { fill, useLocale } from '@/contexts/LocaleContext';
import { site } from '@/lib/site';

type Status = 'idle' | 'sending' | 'success' | 'error';

const field =
  'mt-2 w-full border border-soft bg-white px-4 py-3 text-[rgb(14_20_60)] dark:bg-white/10 dark:text-white';

export default function ContactView() {
  const { m } = useLocale();
  const [status, setStatus] = useState<Status>('idle');

  const send = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus('sending');
    try {
      const response = await fetch(site.contactForm, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form),
      });
      if (!response.ok) throw new Error(String(response.status));
      form.reset();
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className="wrap grid gap-x-16 gap-y-12 py-16 sm:py-20 md:grid-cols-[5fr_7fr]">
      <div>
        <h1 className="text-[clamp(2.2rem,4.4vw,3.6rem)]">{m.contact.title}</h1>
        <p className="mt-5 max-w-[46ch] text-lg text-soft">{m.contact.intro}</p>
        <h2 className="mt-10 text-xl sm:text-xl">{m.contact.direct}</h2>
        <ul className="mt-2">
          <li>
            <a href={`mailto:${site.email}`} className="anchor inline-flex min-h-11 items-center">
              {site.email}
            </a>
          </li>
          <li>
            <a href={site.linkedin} className="anchor inline-flex min-h-11 items-center">
              LinkedIn
            </a>
          </li>
          <li>
            <a href={site.github} className="anchor inline-flex min-h-11 items-center">
              GitHub
            </a>
          </li>
        </ul>
      </div>
      <form onSubmit={send} className="space-y-6">
        <div>
          <label htmlFor="name" className="font-semibold">
            {m.contact.name}
          </label>
          <input id="name" name="name" type="text" required autoComplete="name" className={field} />
        </div>
        <div>
          <label htmlFor="email" className="font-semibold">
            {m.contact.email}
          </label>
          <input id="email" name="email" type="email" required autoComplete="email" className={field} />
        </div>
        <div>
          <label htmlFor="message" className="font-semibold">
            {m.contact.message}
          </label>
          <textarea id="message" name="message" required rows={7} className={field} />
        </div>
        <button type="submit" disabled={status === 'sending'} className="btn-ink disabled:opacity-60">
          {status === 'sending' ? m.contact.sending : m.contact.send}
        </button>
        <p role="status" className="min-h-7 font-medium">
          {status === 'success' && m.contact.success}
          {status === 'error' && fill(m.contact.error, { email: site.email })}
        </p>
      </form>
    </div>
  );
}
