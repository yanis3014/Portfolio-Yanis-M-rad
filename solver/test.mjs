/*
 * Vérifie que les trois solveurs (C, Java, Python) donnent la même réponse,
 * et que cette réponse est juste en la comparant à une recherche exhaustive.
 * Lancer : npm run test:solver   (nécessite java, javac et python3)
 */
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const here = new URL('.', import.meta.url).pathname;
const { instance } = await WebAssembly.instantiate(readFileSync(here + '../public/nonogram.wasm'));
const wasm = instance.exports;
const classes = mkdtempSync(join(tmpdir(), 'nonogram-'));
execFileSync('javac', ['-d', classes, here + 'Nonogram.java']);

const runs = (cells) => cells.join('').split('0').filter(Boolean).map((run) => run.length);
const cluesOf = (grid) => ({
  rows: grid.map(runs),
  columns: grid[0].map((_, c) => runs(grid.map((row) => row[c]))),
});
const asText = (grid) => grid.map((row) => row.map((v) => (v ? '#' : '.')).join('')).join('\n');

function solveC({ rows, columns }) {
  const clues = new Uint8Array(wasm.memory.buffer, wasm.clues(), 40 * 11).fill(0);
  [...rows, ...columns].forEach((line, i) => clues.set(line, i * 11));
  const count = wasm.solve(rows.length, columns.length);
  const cells = new Uint8Array(wasm.memory.buffer, wasm.solutions(), rows.length * columns.length);
  const grid = rows.map((_, r) => [...cells.slice(r * columns.length, (r + 1) * columns.length)]);
  return count ? `${count}\n${asText(grid)}` : '0';
}
const run = (command, args, { rows, columns }) =>
  execFileSync(command, args, {
    input: [`${rows.length} ${columns.length}`, ...[...rows, ...columns].map((l) => l.join(' '))].join('\n') + '\n',
    stdio: ['pipe', 'pipe', 'ignore'],
  }).toString().trim();

function countExhaustively({ rows, columns }) {
  const size = rows.length * columns.length;
  const wanted = JSON.stringify({ rows, columns });
  let count = 0;
  for (let bits = 0; bits < 2 ** size; bits++) {
    const grid = rows.map((_, r) => columns.map((_, c) => (bits >> (r * columns.length + c)) & 1));
    if (JSON.stringify(cluesOf(grid)) === wanted) count++;
  }
  return Math.min(count, 2);
}

const random = (h, w, density) =>
  Array.from({ length: h }, () => Array.from({ length: w }, () => (Math.random() < density ? 1 : 0)));

for (let i = 0; i < 60; i++) {
  const puzzle = cluesOf(random(3, 4, 0.2 + Math.random() * 0.6));
  if (countExhaustively(puzzle) !== +solveC(puzzle)[0]) throw new Error('C faux : ' + JSON.stringify(puzzle));
}
console.log('60 petites grilles : le C trouve le même nombre de solutions que la recherche exhaustive');

for (let i = 0; i < 25; i++) {
  const side = 5 + (i % 11);
  const puzzle = cluesOf(random(side, 20 - side, 0.35 + Math.random() * 0.4));
  if (i % 5 === 4) puzzle.rows[0] = [side]; // la plupart de ces grilles sont impossibles
  const answers = [
    solveC(puzzle),
    run('java', ['-cp', classes, 'Nonogram'], puzzle),
    run('python3', [here + 'nonogram.py'], puzzle),
  ];
  if (new Set(answers).size !== 1) throw new Error('Réponses différentes :\n' + answers.join('\n\n'));
}
console.log('25 grilles : C, Java et Python donnent exactement la même réponse');

const source = readFileSync(here + '../lib/pictograms.ts', 'utf8');
for (const [, name, text] of source.matchAll(/(\w+): `\n([#.\n]+)`/g)) {
  const picture = text.trim();
  const answer = solveC(cluesOf(picture.split('\n').map((row) => [...row].map((cell) => +(cell === '#')))));
  if (answer !== `1\n${picture}`) throw new Error(`${name} : ce dessin n'a pas une solution unique`);
}
console.log("Dessins de l'accueil : une seule solution chacun");
