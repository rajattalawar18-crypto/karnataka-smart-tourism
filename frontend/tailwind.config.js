/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        kar: {
          yellow: '#F59E0B',
          gold: '#D97706',
          red: '#DC2626',
          maroon: '#991B1B',
          forest: '#059669',
          darkgreen: '#064E3B',
          slate: '#0F172A',
          card: '#1E293B',
          cream: '#FFFBEB'
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'serif']
      }
    },
  },
  plugins: [],
}
