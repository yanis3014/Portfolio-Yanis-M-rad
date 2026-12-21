/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.ts'],
  theme: {
    extend: {
      fontFamily: { sans: ['"Schibsted Grotesk Variable"', 'Arial', 'sans-serif'] },
      colors: {
        ink: '#191919',
        soft: '#555555',
        line: '#d9d9d6',
        mist: '#f1f1ef',
        // Une couleur par projet, tirée de son site. Reprises dans le reste de la page.
        olive: '#1d2019',
        teal: '#0c5d55',
        navy: '#22304a',
        sand: '#dcc7a0',
      },
    },
  },
  plugins: [],
};
