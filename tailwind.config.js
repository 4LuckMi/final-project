/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
      'prime-navy': '#1A202C',
      'metallic-gold': '#D4AF37',
      'strong-blue': '#3182CE',
      'soft-slate': '#F7FAFC',
      'charcoal-slate': '#2D3748',
    }
    },
  },
  plugins: [],
}

