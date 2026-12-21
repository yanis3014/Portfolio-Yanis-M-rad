'use client';

import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import Nonogram from './Nonogram';
import { fill, useLocale } from '@/contexts/LocaleContext';
import { cluesOf, solve, type Result } from '@/lib/solver';
import { formatMilliseconds } from '@/lib/format';
import { site } from '@/lib/site';
import type { Source } from '@/lib/solverSource';

const SIZE = 10;

const start = [
  '..######..',
  '.########.',
  '###.##.###',
  '###.##.###',
  '##########',
  '##########',
  '##.####.##',
  '###....###',
  '.########.',
  '..######..',
].map((row) => [...row].map((cell) => cell === '#'));

const blank = () => Array.from({ length: SIZE }, () => Array<boolean>(SIZE).fill(false));

/** Une grille à dessiner, une grille résolue à partir des seuls indices, et le code. */
export default function Lab({ sources, wasmBytes }: { sources: Source[]; wasmBytes: number }) {
  const { locale, m } = useLocale();
  const [drawing, setDrawing] = useState(start);
  const [result, setResult] = useState<Result | 'failed' | null>(null);

  const isEmpty = !drawing.flat().some(Boolean);
  const clues = useMemo(() => cluesOf(drawing), [drawing]);

  useEffect(() => {
    let cancelled = false;
    solve(clues)
      .then((next) => !cancelled && setResult(next))
      .catch(() => !cancelled && setResult('failed'));
    return () => {
      cancelled = true;
    };
  }, [clues]);

  const solved = useMemo(() => {
    if (!result || result === 'failed' || result.count === 0) return new Uint8Array(SIZE * SIZE);
    const [first, second] = result.solutions;
    return first.map((black, i) => (second && second[i] !== black ? 3 : black ? 1 : 2));
  }, [result]);

  let message = '';
  if (result === 'failed') message = m.lab.failed;
  else if (isEmpty) message = m.lab.empty;
  else if (result) {
    message = fill(result.count === 1 ? m.lab.one : m.lab.many, {
      time: formatMilliseconds(result.milliseconds, locale),
    });
  }

  return (
    <section id="labo" className="bg-nuit py-20 text-[rgb(233_237_250)] sm:py-28">
      <div className="wrap">
        <h2>{m.lab.title}</h2>
        <p className="mt-5 max-w-[62ch] text-lg text-white/80">{m.lab.intro}</p>

        <div className="mt-12 grid gap-x-14 gap-y-12 md:grid-cols-2">
          <div>
            <h3>{m.lab.draw}</h3>
            <DrawingGrid drawing={drawing} onChange={setDrawing} />
            <p className="mt-4 text-sm text-white/70">{m.lab.drawHelp}</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <button
                type="button"
                className="btn-mimosa"
                onClick={() => setDrawing(blank().map((row) => row.map(() => Math.random() < 0.6)))}
              >
                {m.lab.random}
              </button>
              <button type="button" className="btn-outline" onClick={() => setDrawing(blank())}>
                {m.lab.clear}
              </button>
            </div>
          </div>
          <div>
            <h3>{m.lab.found}</h3>
            <Nonogram
              clues={clues}
              cells={solved}
              clueSlots={5}
              label={m.lab.foundGrid}
              className="mt-5 max-w-[35rem]"
            />
            <p className="mt-4 min-h-[4.8rem] max-w-[35rem]" aria-live="polite">
              {message}
            </p>
          </div>
        </div>

        <Code sources={sources} wasmBytes={wasmBytes} />
      </div>
    </section>
  );
}

function DrawingGrid({
  drawing,
  onChange,
}: {
  drawing: boolean[][];
  onChange: (update: (previous: boolean[][]) => boolean[][]) => void;
}) {
  const { m } = useLocale();
  const grid = useRef<HTMLDivElement>(null);
  const brush = useRef<boolean | null>(null); // couleur posée pendant un glissé
  const [focus, setFocus] = useState(0);

  const paint = (index: number, black: boolean) =>
    onChange((previous) =>
      previous.map((row, r) =>
        r === Math.floor(index / SIZE) ? row.map((cell, c) => (c === index % SIZE ? black : cell)) : row,
      ),
    );

  const cellUnder = (event: PointerEvent) => {
    const target = document.elementFromPoint(event.clientX, event.clientY)?.closest('[data-cell]');
    return target && grid.current?.contains(target) ? Number((target as HTMLElement).dataset.cell) : null;
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    const index = cellUnder(event);
    if (index === null || event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    brush.current = !drawing[Math.floor(index / SIZE)][index % SIZE];
    setFocus(index);
    paint(index, brush.current);
  };

  const onPointerMove = (event: PointerEvent) => {
    if (brush.current === null) return;
    const index = cellUnder(event);
    if (index !== null) paint(index, brush.current);
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const row = Math.floor(focus / SIZE);
    const column = focus % SIZE;
    const moves: Record<string, number> = {
      ArrowUp: Math.max(row - 1, 0) * SIZE + column,
      ArrowDown: Math.min(row + 1, SIZE - 1) * SIZE + column,
      ArrowLeft: row * SIZE + Math.max(column - 1, 0),
      ArrowRight: row * SIZE + Math.min(column + 1, SIZE - 1),
    };
    if (event.key === ' ' || event.key === 'Enter') {
      event.preventDefault();
      paint(focus, !drawing[row][column]);
    } else if (event.key in moves) {
      event.preventDefault();
      const next = moves[event.key];
      setFocus(next);
      grid.current?.querySelector<HTMLElement>(`[data-cell="${next}"]`)?.focus();
    }
  };

  return (
    <div
      ref={grid}
      role="group"
      aria-label={m.lab.draw}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={() => (brush.current = null)}
      onPointerCancel={() => (brush.current = null)}
      onKeyDown={onKeyDown}
      className="mt-5 grid max-w-[26.25rem] cursor-crosshair touch-none select-none grid-cols-10 gap-[3px]"
    >
      {drawing.flat().map((black, i) => (
        <button
          key={i}
          type="button"
          data-cell={i}
          tabIndex={i === focus ? 0 : -1}
          onFocus={() => setFocus(i)}
          aria-pressed={black}
          aria-label={fill(m.lab.cell, { row: Math.floor(i / SIZE) + 1, column: (i % SIZE) + 1 })}
          className={`aspect-square cursor-crosshair transition-colors duration-100 focus-visible:z-10 ${
            black ? 'bg-white' : 'bg-white/10 hover:bg-white/25'
          }`}
        />
      ))}
    </div>
  );
}

function Code({ sources, wasmBytes }: { sources: Source[]; wasmBytes: number }) {
  const { locale, m } = useLocale();
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const source = sources[active];
  const size = new Intl.NumberFormat(locale, { maximumFractionDigits: 1 }).format(wasmBytes / 1000);

  const onKeyDown = (event: KeyboardEvent) => {
    const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
    if (!step) return;
    const next = (active + step + sources.length) % sources.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="mt-20">
      <h3 className="text-2xl">{m.lab.codeTitle}</h3>
      <div role="tablist" aria-label={m.lab.tabs} onKeyDown={onKeyDown} className="mt-5 flex">
        {sources.map(({ id, name }, i) => (
          <button
            key={id}
            ref={(element) => {
              tabs.current[i] = element;
            }}
            type="button"
            role="tab"
            id={`tab-${id}`}
            aria-selected={i === active}
            aria-controls="solver-code"
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className={`min-h-12 px-5 font-semibold sm:px-7 ${
              i === active ? 'bg-white/10 text-white' : 'text-white/70 hover:text-white'
            }`}
          >
            {name}
          </button>
        ))}
      </div>
      <div id="solver-code" role="tabpanel" aria-labelledby={`tab-${source.id}`} className="bg-white/10 p-5 sm:p-8">
        <p className="max-w-[62ch]">{fill(m.lab[source.id], { size })}</p>
        <div className="code mt-6 [&_pre]:overflow-x-auto" dangerouslySetInnerHTML={{ __html: source.html }} />
        <a
          href={`${site.repository}/blob/main/${source.file}`}
          className="mt-6 inline-flex min-h-11 items-center font-semibold underline decoration-1 underline-offset-4 hover:decoration-2"
        >
          {m.lab.source}
        </a>
      </div>
    </div>
  );
}
