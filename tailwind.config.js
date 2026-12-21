/** @type {import('tailwindcss').Config} */
const token = (name) => `rgb(var(--${name}) / <alpha-value>)`;

module.exports = {
  darkMode: 'class',
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Anybody Variable"', 'system-ui', 'sans-serif'],
        sans: ['"Instrument Sans Variable"', 'system-ui', 'sans-serif'],
        mono: ['"Martian Mono Variable"', 'ui-monospace', 'monospace'],
      },
      colors: {
        paper: token('paper'), // fond de page
        ink: token('ink'), // texte
        soft: token('soft'), // texte secondaire
        line: token('line'), // filets
        link: token('link'),
        outremer: token('outremer'), // bandeau d'accueil
        nuit: token('nuit'), // labo
        mimosa: token('mimosa'), // accent, avec parcimonie
      },
    },
  },
  plugins: [],
};
