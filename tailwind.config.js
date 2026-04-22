/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        cream: '#f5f1ea',
        charcoal: '#1a1f2e',
        teal: {
          DEFAULT: '#2d4654',
          dark: '#1e3039',
          light: '#4a6b7c'
        },
        accent: {
          DEFAULT: '#c87f5c',
          dark: '#a65f3e'
        }
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'serif']
      }
    }
  },
  plugins: [require('@tailwindcss/typography')]
}