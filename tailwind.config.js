/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        primary: {
            DEFAULT: '#00E5FF', // Neon Cyan
            hover: '#00B8CC',
        },
        secondary: '#1F2937',
        accent: '#FF2E63', // Neon Red/Pink
        dark: '#0F172A',
        light: '#F3F4F6',
      },
      boxShadow: {
        'neon': '0 0 10px rgba(0, 229, 255, 0.7)',
        'glass': '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
      }
    },
  },
  plugins: [],
}
