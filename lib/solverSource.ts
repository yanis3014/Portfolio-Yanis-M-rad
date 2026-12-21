import { readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { createCssVariablesTheme, createHighlighter } from 'shiki';

/** Côté serveur uniquement : lit les vrais fichiers du dossier solver/ à la compilation. */

export type Source = { id: 'c' | 'java' | 'python'; name: string; file: string; html: string };

const files = [
  { id: 'c', name: 'C', file: 'nonogram.c' },
  { id: 'java', name: 'Java', file: 'Nonogram.java' },
  { id: 'python', name: 'Python', file: 'nonogram.py' },
] as const;

/** Garde le passage entre @extrait et @fin, sans son indentation commune. */
function excerpt(source: string) {
  const lines = source.split('\n');
  const start = lines.findIndex((line) => line.includes('@extrait')) + 1;
  const end = lines.findIndex((line) => line.includes('@fin'));
  const kept = lines.slice(start, end);
  const indent = Math.min(...kept.filter((line) => line.trim()).map((line) => line.search(/\S/)));
  return kept.map((line) => line.slice(indent)).join('\n');
}

export async function readSolverSources(): Promise<{ sources: Source[]; wasmBytes: number }> {
  const theme = createCssVariablesTheme({ name: 'css-variables', variablePrefix: '--shiki-' });
  const highlighter = await createHighlighter({ themes: [theme], langs: files.map(({ id }) => id) });
  const sources = files.map(({ id, name, file }) => ({
    id,
    name,
    file: `solver/${file}`,
    html: highlighter.codeToHtml(excerpt(readFileSync(join(process.cwd(), 'solver', file), 'utf8')), {
      lang: id,
      theme: 'css-variables',
    }),
  }));
  highlighter.dispose();
  return { sources, wasmBytes: statSync(join(process.cwd(), 'public/nonogram.wasm')).size };
}
