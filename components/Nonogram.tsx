import type { Clues } from '@/lib/solver';

/** 0 : inconnue, 1 : noire, 2 : vide, 3 : ambiguë. */
export type Cell = 0 | 1 | 2 | 3;

const CLUE = 0.62; // place d'un indice, en cases
const GAP = 0.07;

/** Dessine une grille et ses indices. Purement visuel : l'état vient de l'extérieur. */
export default function Nonogram({
  clues,
  cells,
  label,
  showDots = false,
  clueSlots,
  className = '',
}: {
  clues: Clues;
  cells: ArrayLike<number>;
  label: string;
  /** Marque d'un point les cases déduites vides, comme un joueur le ferait. */
  showDots?: boolean;
  /** Réserve toujours la même place aux indices pour que la grille ne bouge pas. */
  clueSlots?: number;
  className?: string;
}) {
  const height = clues.rows.length;
  const width = clues.columns.length;
  const slots = clueSlots ?? Math.max(1, ...clues.rows.concat(clues.columns).map((line) => line.length));
  const margin = slots * CLUE + 0.25;

  return (
    <svg
      viewBox={`${-margin} ${-margin} ${width + margin} ${height + margin}`}
      role="img"
      aria-label={label}
      className={`nonogram block h-auto w-full ${className}`}
    >
      <g aria-hidden="true" textAnchor="middle" dominantBaseline="central">
        {clues.rows.map((line, r) =>
          line.map((clue, i) => (
            <text key={`${r}-${i}`} x={-0.4 - (line.length - 1 - i) * CLUE} y={r + 0.52}>
              {clue}
            </text>
          )),
        )}
        {clues.columns.map((line, c) =>
          line.map((clue, i) => (
            <text key={`${c}-${i}`} x={c + 0.5} y={-0.42 - (line.length - 1 - i) * CLUE}>
              {clue}
            </text>
          )),
        )}
      </g>
      {Array.from({ length: height * width }, (_, i) => {
        const x = i % width;
        const y = Math.floor(i / width);
        const cell = cells[i] ?? 0;
        return (
          <g key={i}>
            <rect
              x={x + GAP / 2}
              y={y + GAP / 2}
              width={1 - GAP}
              height={1 - GAP}
              className={`cell-${cell}`}
            />
            {showDots && cell === 2 && <circle cx={x + 0.5} cy={y + 0.5} r={0.08} className="dot" />}
          </g>
        );
      })}
    </svg>
  );
}
