# Portfolio de Yanis M'rad

Le code de [yanismrad.fr](https://yanismrad.fr) : Next.js 14, TypeScript, Tailwind CSS, et un solveur de nonogrammes écrit en C.

## Lancer le site

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # version de production
```

## Ajouter une réalisation

1. Créer `public/work/<slug>/` et y placer les captures : `1.webp`, `2.webp`, etc. La première sert de couverture.
2. Ajouter une entrée dans `data/projects.ts`, avec les textes en français et en anglais.

La page du projet, la liste et le sitemap se mettent à jour tout seuls.

Les autres textes du site sont dans `locales/fr.json` et `locales/en.json`. L'e-mail et les liens sont dans `lib/site.ts`.

## Le solveur de nonogrammes

Un nonogramme est un dessin caché derrière des chiffres : chaque ligne et chaque colonne indique la longueur de ses blocs noirs.

| Fichier | Rôle |
|-|-|
| `solver/nonogram.c` | Version exécutée par le site, compilée en WebAssembly |
| `solver/Nonogram.java`, `solver/nonogram.py` | Le même algorithme en Java et en Python |
| `solver/test.mjs` | Compare les trois versions entre elles et à une recherche exhaustive |
| `lib/solver.ts` | Appelle le programme C depuis la page |
| `lib/pictograms.ts` | Les dessins de l'accueil |

**Principe.** Pour une ligne, `place(k, p)` essaie de poser les blocs restants à partir de la case `p`, avec mémoïsation, et note ce que chaque case peut devenir. Une case qui ne peut être que noire, ou que vide, est déduite. On alterne lignes et colonnes jusqu'à ce que plus rien ne change. S'il reste des inconnues, on essaie les deux valeurs d'une case et on s'arrête à la deuxième solution, ce qui suffit pour savoir que la grille est ambiguë.

```bash
npm run test:solver     # nécessite java, javac et python3
npm run build:solver    # après une modification du C ; nécessite clang et wasm-ld
```
