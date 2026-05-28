/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#4D4CFF',   // Authority Blue
          ivory: '#fffbf5',     // Warm Ivory Balance
          gold: '#C89B3C',      // Saffron Gold Soul + Depth
          dark: '#1a1a24',      // Deep slate for readable body text
        }
      },
      fontFamily: {
        heading: ['"League Spartan"', 'sans-serif'],
        subheading: ['"Futura"', '"Century Gothic"', 'sans-serif'], 
        body: ['"Futura"', '"Century Gothic"', 'sans-serif'], 
      },
      animation: {
        'spin-slow': 'spin 40s linear infinite',
        'spin-reverse-slower': 'spin 60s linear infinite reverse',
      }
    },
  },
  plugins: [],
}