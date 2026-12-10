/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        blush: {
          50: '#f1f7f4',
          100: '#e1ede6',
          200: '#c5dbd0',
          300: '#9fc2b1',
          400: '#6f9d86',
        },
        ivory: '#f6f8f5',
        plum: {
          900: '#06140f',
          800: '#0d2219',
          700: '#16332a',
        },
        champagne: {
          300: '#eedcb0',
          400: '#dcc08a',
          500: '#c9a862',
          600: '#a88644',
        },
        ink: '#1f3a30',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        script: ['"Great Vibes"', 'cursive'],
        sans: ['"Montserrat"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        gold: '0 10px 40px -12px rgba(201,168,98,0.45)',
        book: '0 30px 60px -20px rgba(120,80,90,0.35)',
      },
    },
  },
  plugins: [],
};
