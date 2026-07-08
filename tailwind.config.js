/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: '#8B5CF6',
        rose: '#EC4899',
        ink: '#221B3A'
      },
      boxShadow: {
        glow: '0 24px 80px rgba(139, 92, 246, 0.22)'
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif']
      }
    }
  },
  plugins: []
};
