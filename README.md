# Portfolio de Yanis M'rad

Le code de [yanismrad.fr](https://yanismrad.fr) : une page unique en Next.js 14, TypeScript et Tailwind CSS.

## Lancer le site

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # version de production
```

## Modifier le contenu

| Quoi | Où |
|-|-|
| Les projets (textes français et anglais, liens, technologies) | `data/projects.ts` |
| Tous les autres textes | `locales/fr.json` et `locales/en.json` |
| L'e-mail et les liens | `lib/site.ts` |
| Les images d'un projet | `public/work/<slug>/1.webp`, `2.webp`, etc. |
| Le CV | `public/documents/cv.pdf` |

## Ajouter un projet

1. Placer les captures dans `public/work/<slug>/`. La première sert de couverture.
2. Ajouter une entrée dans `data/projects.ts`. Le projet apparaît dans « D'autres projets ».
3. Pour le montrer en grand, ajouter son slug à `featured` dans le même fichier et une couleur dans `components/Bands.tsx`. Une capture de la page entière, `page.webp`, défile alors dans le cadre.

## Animations

Elles sont en CSS (`styles/globals.css`). `components/Bands.tsx` calcule seulement l'avancée du défilement et la transmet au CSS. Elles sont désactivées pour les visiteurs qui ont demandé moins d'animations dans les réglages de leur appareil.
