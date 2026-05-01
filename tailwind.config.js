/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        coffee: {
          50:  '#fdf8f0',
          100: '#faebd7',
          200: '#f5d0a9',
          300: '#e8a96a',
          400: '#d4813a',
          500: '#b8621e',
          600: '#924d18',
          700: '#6e3a14',
          800: '#4a2710',
          900: '#2d170a',
        },
      },
    },
  },
  plugins: [],
};
