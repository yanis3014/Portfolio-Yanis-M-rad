'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import en from '@/locales/en.json';
import fr from '@/locales/fr.json';

export type Locale = 'fr' | 'en';
type Messages = typeof fr;

const messages: Record<Locale, Messages> = { fr, en };

const LocaleContext = createContext<{
  locale: Locale;
  setLocale: (locale: Locale) => void;
  m: Messages;
} | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>('fr');

  useEffect(() => {
    try {
      if (localStorage.getItem('locale') === 'en') setLocale('en');
    } catch {}
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const choose = (next: Locale) => {
    setLocale(next);
    try {
      localStorage.setItem('locale', next);
    } catch {}
  };

  return (
    <LocaleContext.Provider value={{ locale, setLocale: choose, m: messages[locale] }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) throw new Error('useLocale doit être utilisé dans LocaleProvider');
  return context;
}

/** fill('Exemple : {name}', { name: 'Dinary' }) donne « Exemple : Dinary ». */
export function fill(text: string, values: Record<string, string | number>) {
  return text.replace(/\{(\w+)\}/g, (_, key) => String(values[key] ?? ''));
}
