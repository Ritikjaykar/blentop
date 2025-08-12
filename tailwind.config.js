/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Roboto', 'Arial', 'Helvetica', 'sans-serif'], // 🆕 Add this line
        poppins: ['Poppins', 'sans-serif'],
      },
      fontSize:{
        'responsive-base': 'clamp(20px, 1.6vw, 26px)',
      },
      animation: {
        fadeInUp: 'fadeInUp 0.6s ease-out both',
        scroll: 'scroll 4s linear infinite',
      },
      keyframes: {
        fadeInUp: {
          '0%': {
            opacity: '0',
            transform: 'translateY(20px)',
          },
          '100%': {
            opacity: '1',
            transform: 'translateY(0)',
          },
        },
        scroll: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-100%)' },
        },
      },
    },
  },
  plugins: [],
};
