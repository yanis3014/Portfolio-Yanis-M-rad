'use client';

import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import Nonogram from './Nonogram';
import { fill, useLocale } from '@/contexts/LocaleContext';
import { trades } from '@/data/projects';
import { parsePictogram, pictograms } from '@/lib/pictograms';
import { cluesOf, solve } from '@/lib/solver';
import { formatMilliseconds } from '@/lib/format';

const DURATION = 1900; // durée du replay, en millisecondes

/**
 * Chaque métier est un nonogramme. Le solveur C reçoit les indices, puis la page
 * rejoue ses déductions dans l'ordre où il les a faites.
 */
export default function HeroSolver() {
  const { locale, m } = useLocale();
  const [selected, setSelected] = useState(0);
  const [cells, setCells] = useState<Uint8Array>(() => new Uint8Array(225));
  const [status, setStatus] = useState<{ kind: 'solving' | 'solved' | 'failed'; ms?: number }>({
    kind: 'solving',
  });
  const frame = useRef(0);

  const project = trades[selected];
  const picture = useMemo(() => parsePictogram(pictograms[project.trade.pictogram]), [project]);
  const clues = useMemo(() => cluesOf(picture), [picture]);

  useEffect(() => {
    let cancelled = false;
    setCells(new Uint8Array(225));
    setStatus({ kind: 'solving' });

    solve(clues)
      .then(({ steps, solutions, milliseconds }) => {
        if (cancelled) return;
        const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const start = performance.now();
        const draw = (now: number) => {
          const progress = still ? 1 : Math.min(1, (now - start) / DURATION);
          if (progress === 1) {
            setCells(solutions[0].map((black) => (black ? 1 : 2)));
            setStatus({ kind: 'solved', ms: milliseconds });
            return;
          }
          const next = new Uint8Array(225);
          steps.slice(0, Math.ceil(steps.length * progress)).forEach(({ index, black }) => {
            next[index] = black ? 1 : 2;
          });
          setCells(next);
          frame.current = requestAnimationFrame(draw);
        };
        frame.current = requestAnimationFrame(draw);
      })
      .catch(() => {
        if (cancelled) return;
        setCells(Uint8Array.from(picture.flat(), (black) => (black ? 1 : 2)));
        setStatus({ kind: 'failed' });
      });

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame.current);
    };
  }, [clues, picture]);

  const trade = project.trade.label[locale];

  return (
    <div>
      <Nonogram
        clues={clues}
        cells={cells}
        clueSlots={6}
        showDots={status.kind === 'solving'}
        label={fill(m.hero.grid, { name: trade })}
      />
      <p className="mt-3 min-h-[3.2rem] text-sm text-white/85 sm:min-h-[1.6rem]" aria-live="polite">
        {status.kind === 'solving' && m.hero.solving}
        {status.kind === 'solved' &&
          fill(m.hero.solved, { time: formatMilliseconds(status.ms ?? 0, locale) })}
        {status.kind === 'failed' && m.hero.failed}
      </p>
      <fieldset className="mt-3">
        <legend className="sr-only">{m.hero.choose}</legend>
        <div className="flex flex-wrap gap-2">
          {trades.map(({ slug, trade: { label } }, i) => (
            <button
              key={slug}
              type="button"
              aria-pressed={i === selected}
              onClick={() => setSelected(i)}
              className={`min-h-11 px-3.5 text-[0.95rem] font-semibold transition-colors ${
                i === selected ? 'bg-white text-outremer' : 'bg-white/15 hover:bg-white/25'
              }`}
            >
              {label[locale]}
            </button>
          ))}
        </div>
      </fieldset>
      <Link
        href={`/projects/${project.slug}`}
        className="mt-4 inline-flex min-h-11 items-center font-semibold underline decoration-1 underline-offset-4 hover:decoration-2"
      >
        {fill(m.hero.open, { name: project.name })}
      </Link>
    </div>
  );
}
