/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#be185d', // rose-700 - more professional pink
        'primary-hover': '#9f1239', // rose-800
        'primary-light': '#fdf2f8', // rose-50
        'primary-medium': '#f9a8d4', // rose-300
        secondary: '#6b7280', // gray-500
        accent: '#1f2937', // gray-800
      },
      spacing: {
        'section': '2rem',
        'container': '1rem',
      },
      borderRadius: {
        'container': '0.75rem',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}
