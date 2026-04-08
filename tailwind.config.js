
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'hire-red': {
          DEFAULT: '#c53030',
          dark:    '#9b2c2c',
          light:   '#e53e3e',
        },
        'hire-navy': {
          DEFAULT: '#0f172a',
          darker:  '#020617',
        },
        'hire-gray': {
          dark:    '#1e293b',
          light:   '#cbd5e1',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}