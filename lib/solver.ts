/** Pont entre la page et le solveur C (solver/nonogram.c), compilé en WebAssembly. */

export type Clues = { rows: number[][]; columns: number[][] };
export type Step = { index: number; black: boolean };
export type Result = {
  /** 0 : impossible, 1 : un seul dessin possible, 2 : plusieurs. */
  count: 0 | 1 | 2;
  solutions: Uint8Array[];
  /** Cases dans l'ordre où le solveur les a déduites. */
  steps: Step[];
  milliseconds: number;
};

type Exports = {
  memory: WebAssembly.Memory;
  clues(): number;
  solutions(): number;
  steps(): number;
  step_count(): number;
  solve(height: number, width: number): 0 | 1 | 2;
};

const MAX_LINES = 40; // 20 lignes + 20 colonnes
const CLUE_STRIDE = 11; // 10 indices au plus, puis 0
const MAX_CELLS = 400;

export function cluesOf(grid: boolean[][]): Clues {
  const runs = (cells: boolean[]) => {
    const found: number[] = [];
    cells.forEach((black, i) => {
      if (!black) return;
      if (i > 0 && cells[i - 1]) found[found.length - 1]++;
      else found.push(1);
    });
    return found;
  };
  return { rows: grid.map(runs), columns: grid[0].map((_, c) => runs(grid.map((row) => row[c]))) };
}

let loading: Promise<Exports> | null = null;

function load(): Promise<Exports> {
  loading ??= fetch('/nonogram.wasm')
    .then((response) => {
      if (!response.ok) throw new Error(`nonogram.wasm : ${response.status}`);
      return response.arrayBuffer();
    })
    .then((bytes) => WebAssembly.instantiate(bytes))
    .then(({ instance }) => instance.exports as unknown as Exports)
    .catch((error) => {
      loading = null;
      throw error;
    });
  return loading;
}

export async function solve({ rows, columns }: Clues): Promise<Result> {
  const wasm = await load();
  const input = new Uint8Array(wasm.memory.buffer, wasm.clues(), MAX_LINES * CLUE_STRIDE);
  input.fill(0);
  [...rows, ...columns].forEach((line, i) => input.set(line, i * CLUE_STRIDE));

  // L'horloge du navigateur est arrondie : on mesure une série et on divise.
  const start = performance.now();
  let runs = 0;
  let count: 0 | 1 | 2;
  do {
    count = wasm.solve(rows.length, columns.length);
    runs++;
  } while (runs < 200 && performance.now() - start < 6);
  const milliseconds = (performance.now() - start) / runs;

  const cells = rows.length * columns.length;
  const buffer = wasm.memory.buffer;
  const solutions = Array.from({ length: count }, (_, i) =>
    new Uint8Array(buffer, wasm.solutions() + i * MAX_CELLS, cells).slice(),
  );
  const steps = Array.from(new Uint16Array(buffer, wasm.steps(), wasm.step_count()), (step) => ({
    index: step >> 1,
    black: (step & 1) === 1,
  }));
  return { count, solutions, steps, milliseconds };
}
