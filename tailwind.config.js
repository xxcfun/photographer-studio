/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js}'],
  theme: {
    extend: {
      colors: {
        cream: '#F8F6F3',
        stone: {
          50: '#F3F1EE',
          100: '#E8E6E3',
          200: '#D4D2CF',
          300: '#B8B5B0',
          400: '#9A9690',
          500: '#7A7670',
          600: '#5C5954',
          700: '#4A4A48',
          800: '#3A3937',
          900: '#2A2928',
        },
        coffee: '#C4B5A5',
        film: '#D4A574',
        morandi: {
          blue: '#A8B8C4',
          green: '#B5C4B0',
          pink: '#C9B8B8',
        },
      },
      fontFamily: {
        sans: ['"DM Sans"', '"Noto Sans SC"', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        card: '1rem',
        soft: '0.75rem',
      },
      spacing: {
        section: '6rem',
      },
      transitionDuration: {
        reveal: '700ms',
      },
    },
  },
  plugins: [],
}
