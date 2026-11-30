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
        dark: {
          950: '#06090e',
          900: '#0a0e17',
          850: '#0d131f',
          800: '#111827',
          750: '#151f32',
          700: '#1f2937',
          650: '#263449',
          600: '#374151',
          500: '#4b5563',
          400: '#9ca3af',
        },
        brand: {
          green: '#10b981',
          greenLight: '#34d399',
          greenDark: '#059669',
          greenGlow: 'rgba(16, 185, 129, 0.15)',
          cyan: '#06b6d4',
          blue: '#3b82f6',
          purple: '#8b5cf6',
          amber: '#f59e0b',
          rose: '#f43f5e',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['Fira Code', 'JetBrains Mono', 'Menlo', 'monospace'],
      },
      boxShadow: {
        'glow-green': '0 0 20px -3px rgba(16, 185, 129, 0.25)',
        'glow-cyan': '0 0 20px -3px rgba(6, 182, 212, 0.25)',
      }
    },
  },
  plugins: [],
}
