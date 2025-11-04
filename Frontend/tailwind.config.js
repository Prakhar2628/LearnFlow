/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      animation: {
        'gradient': 'gradient 8s linear infinite',
        'shimmer': 'shimmer 2s linear infinite',
      },  
      keyframes: {
        gradient: {
          '0%, 100%': {
            'background-size': '200% 200%',
            'background-position': 'left center'
          },
          '50%': {
            'background-size': '200% 200%',
            'background-position': 'right center'
          },
        },
        shimmer: {
          '0%': {
            'opacity': '0',
            'transform': 'translateX(-100%)',
          },
          '50%': {
            'opacity': '1',
          },
          '100%': {
            'opacity': '0',
            'transform': 'translateX(100%)',
          },
        }
      },
    },
  },
  plugins: [],
}