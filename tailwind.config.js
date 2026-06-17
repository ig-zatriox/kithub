/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#E6EDF4',
          100: '#BDDBE8',
          200: '#7BBDE8',
          300: '#6EA2B3',
          400: '#4E8EA2',
          500: '#49769F',
          600: '#0A4174',
          700: '#001D39',
          800: '#001529',
          900: '#000F1C',
        },
        accent: {
          50: '#FDF8F0',
          100: '#F8D299',
          200: '#F59651',
          300: '#E8854B',
          400: '#D57340',
          500: '#C46035',
        },
        purple: {
          50: '#F5E8FA',
          100: '#D8B8E8',
          200: '#804A8A',
          300: '#6B3D75',
          400: '#502C56',
          500: '#340353',
          600: '#2A0242',
          700: '#1E0130',
        },
      },
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'premium': '0 4px 20px rgba(0, 29, 57, 0.08)',
        'premium-lg': '0 8px 40px rgba(0, 29, 57, 0.12)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
