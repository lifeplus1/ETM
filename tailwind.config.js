export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['Georgia', 'serif'],
      },
      colors: {
        teal: {
          700: '#1F4F4F',
          800: '#2A5C5C',
          900: '#1A3C3C',
          950: '#142828',
        },
        gold: {
          100: '#D4A017',
          200: '#E0B11D',
          300: '#F2C94C',
        },
        lavender: {
          purple: '#8A6F9C',
        },
      },
    },
  },
  plugins: [],
};