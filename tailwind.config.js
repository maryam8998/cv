/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0a0e27',
        secondary: '#1a1f3a',
        accent: '#00d4ff',
        gold: '#ffd700',
        success: '#10b981',
        danger: '#ef4444',
        neutral: '#e8eef7',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Space Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}