'use client';

import { useState, type FormEvent } from 'react';
import { fill, useLocale } from '@/contexts/LocaleContext';
import { site } from '@/lib/site';

type Status = 'idle' | 'sending' | 'success' | 'error';

const field =
  'mt-1 block w-full rounded-none border-0 border-b border-white/60 bg-transparent px-0 py-3 text-lg text-white transition-colors focus:border-sand focus:outline-none focus:shadow-[0_2px_0_0_#dcc7a0]';

export default function Contact() {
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
    <section id="contact" className="bg-teal text-white">
      <div className="wrap grid gap-x-20 gap-y-12 py-20 sm:py-28 lg:grid-cols-2">
        <div className="flex flex-col justify-between gap-10">
          <h2 className="max-w-[14ch] text-[clamp(2.4rem,5.4vw,4.6rem)]">{m.contact.title}</h2>
          <ul className="flex flex-wrap gap-x-8">
            {[
              { href: `mailto:${site.email}`, label: site.email },
              { href: site.linkedin, label: 'LinkedIn' },
              { href: site.github, label: 'GitHub' },
            ].map(({ href, label }) => (
              <li key={href}>
                <a href={href} className="link">
                  <span>{label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <form onSubmit={send} className="space-y-7">
          <div>
            <label htmlFor="name">{m.contact.name}</label>
            <input id="name" name="name" type="text" required autoComplete="name" className={field} />
          </div>
          <div>
            <label htmlFor="email">{m.contact.email}</label>
            <input id="email" name="email" type="email" required autoComplete="email" className={field} />
          </div>
          <div>
            <label htmlFor="message">{m.contact.message}</label>
            <textarea id="message" name="message" required rows={4} className={`${field} resize-y`} />
          </div>
          <button type="submit" disabled={status === 'sending'} className="btn bg-white text-ink hover:bg-sand disabled:opacity-70">
            {status === 'sending' ? m.contact.sending : m.contact.send}
          </button>
          <p role="status" className="min-h-7 font-medium">
            {status === 'success' && m.contact.success}
            {status === 'error' && fill(m.contact.error, { email: site.email })}
          </p>
        </form>
      </div>
      <p className="wrap border-t border-white/25 py-6 text-base text-white/85">
        © {new Date().getFullYear()} {site.name}
      </p>
    </section>
  );
}
