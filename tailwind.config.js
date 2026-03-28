/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        earth: '#2D3A1E',
        'earth-light': '#3E5028',
        wheat: '#C8A96E',
        'wheat-light': '#E4C98A',
        cream: '#F5F0E8',
        'cream-deep': '#EDE5D4',
        'green-fresh': '#4A7C45',
        'green-muted': '#6B9465',
        rust: '#B85C38',
        'rust-light': '#D4734E',
        'amber-shelf': '#D97706',
        'red-critical': '#B91C1C',
        charcoal: '#1C1C1C',
        'text-muted': '#6B6B5E',
        surface: '#FAFAF6',
        'border-soft': '#DDD8CC',
        'border-light': '#EEE9DF',
      },
      fontFamily: {
        serif: ['"DM Serif Display"', 'serif'],
        sans: ['"DM Sans"', 'sans-serif'],
        mono: ['"DM Mono"', 'monospace'],
      },
      backgroundImage: {
        'dot-grid': 'radial-gradient(circle, rgba(200, 169, 110, 0.2) 1px, transparent 1px)',
      },
      backgroundSize: {
        'dot-grid': '20px 20px',
      },
      keyframes: {
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      },
      animation: {
        'fade-in-up': 'fade-in-up 0.5s ease-out forwards',
      }
    },
  },
  plugins: [],
}
