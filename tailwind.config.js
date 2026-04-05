/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FFFCF8',
          100: '#FFF8F2',
          200: '#FFF0E4',
          300: '#FFE4CC',
        },
        peach: {
          100: '#FFE8D6',
          200: '#FFD5B8',
          300: '#FFB899',
          400: '#FF9A72',
          500: '#FF7C4D',
          600: '#F05E2C',
        },
        sage: {
          100: '#E8F4EF',
          200: '#C8E4D8',
          300: '#A0CDB8',
          400: '#7AAF97',
          500: '#5C9278',
          600: '#3F7559',
        },
        warm: {
          900: '#2C2015',
          800: '#3D2E20',
          700: '#5A4535',
        }
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', 'San Francisco', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        'card': '0 2px 16px rgba(44, 32, 21, 0.08)',
        'card-hover': '0 4px 24px rgba(44, 32, 21, 0.14)',
        'float': '0 8px 32px rgba(44, 32, 21, 0.16)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
    },
  },
  plugins: [],
}
