/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'yandex': {
          'yellow': '#FFDB4D',
          'yellow-dark': '#FFC107',
          'black': '#000000',
          'gray-dark': '#1A1A1A',
          'gray': '#666666',
          'gray-light': '#F5F5F5',
          'white': '#FFFFFF',
        },
      },
    },
  },
  plugins: [],
}
