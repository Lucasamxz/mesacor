/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        brandDark: '#0a0a0a',
        brandCard: '#141414',
        brandGold: '#f59e0b',
        brandGoldHover: '#d97706',
        brandOrange: '#ea580c',
        brandRed: '#dc2626'
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Montserrat', 'sans-serif']
      }
    },
  },
  plugins: [],
}