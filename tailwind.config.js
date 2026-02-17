/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#fef7ee',
          100: '#fdedd7',
          200: '#fad8ae',
          300: '#f7bb7a',
          400: '#f39444',
          500: '#f07420',
          600: '#e15916',
          700: '#bb4114',
          800: '#953418',
          900: '#782d16',
        },
      },
    },
  },
  plugins: [],
}
