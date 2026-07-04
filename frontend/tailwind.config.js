/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        titanDark: '#0F0F0F',
        titanGold: '#FFD700',
        titanOrange: '#FF8C00',
        titanCard: '#1A1A1A',
        titanGray: '#A0A0A0'
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'sans-serif'],
      },
      backgroundImage: {
        'titan-gradient': 'linear-gradient(135deg, #0F0F0F 0%, #1A1A1A 100%)',
        'gold-gradient': 'linear-gradient(135deg, #FFD700 0%, #FF8C00 100%)',
      },
      boxShadow: {
        'gold-glow': '0 0 20px rgba(255, 215, 0, 0.2)',
        'orange-glow': '0 0 20px rgba(255, 140, 0, 0.3)',
      }
    },
  },
  plugins: [],
}
