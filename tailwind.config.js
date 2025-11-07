// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'title': ['Merriweather', 'serif'],
        'body': ['Inter', 'sans-serif'],
      },
      colors: {
        'primary': '#a17451',
        'accent': '#c17a65',
        'bg': '#f8f5f0',
        'text-primary': '#2f2f2f',
        'text-secondary': '#7a8b7f',
      },
      backgroundColor: {
        'bg': '#f8f5f0',
      }
    },
  },
  plugins: [],
}