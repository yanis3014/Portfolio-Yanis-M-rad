'use client';

import { Moon, Sun } from 'lucide-react';
import { useTheme } from './ThemeProvider';
import { useLocale } from '@/contexts/LocaleContext';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const { m } = useLocale();
  const label = theme === 'dark' ? m.theme.toLight : m.theme.toDark;
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className="grid h-11 w-11 place-items-center hover:text-link"
    >
      {theme === 'dark' ? <Sun size={20} aria-hidden /> : <Moon size={20} aria-hidden />}
    </button>
  );
}
