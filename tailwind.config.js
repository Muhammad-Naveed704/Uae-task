/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        setapp: {
          dark: '#28242E', // Dark purple-grey background
          darkAlt: '#1A1A1A', // Darker variant
          darkButton: '#3A3540', // Button background
          purple: '#8B5CF6', // Purple accent
          purpleDark: '#6D28D9', // Darker purple
          pink: '#F0B0C0', // Pink blob
          pinkCard: '#DF96AE', // First card background
          orange: '#F7A87E', // Orange blob
          blue: '#A0D0E0', // Light blue blob
          teal: '#80C0C0', // Teal blob
          yellow: '#F0E0A0', // Yellow blob
          beige: '#E8D5C4', // Beige/light brown
          beigeCard: '#F4F0E4', // Second card background
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'], 
      },
      animation: {
        blob: 'blob 7s infinite',
      },
      keyframes: {
        blob: {
          '0%': {
            transform: 'translate(0px, 0px) scale(1)',
          },
          '33%': {
            transform: 'translate(30px, -50px) scale(1.1)',
          },
          '66%': {
            transform: 'translate(-20px, 20px) scale(0.9)',
          },
          '100%': {
            transform: 'translate(0px, 0px) scale(1)',
          },
        },
      },
    },
  },
  plugins: [],
}

