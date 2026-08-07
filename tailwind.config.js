/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: '#F7F0E4',
          card: '#FFFCF6',
          dim: '#EFE5D3',
        },
        espresso: {
          900: '#1E140F',
          800: '#241611',
          700: '#3A2418',
          600: '#4E3122',
        },
        coffee: {
          600: '#6B4530',
          500: '#8A5A3E',
        },
        copper: {
          400: '#D89860',
          500: '#C17F3F',
          600: '#A9662C',
        },
        ink: '#2A1D16',
        muted: '#8A7A6A',
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        body: ['"Manrope"', 'sans-serif'],
      },
      borderRadius: {
        xl2: '1.75rem',
        blob: '63% 37% 54% 46% / 55% 48% 52% 45%',
      },
      boxShadow: {
        soft: '0 20px 60px -20px rgba(36, 22, 17, 0.25)',
        card: '0 12px 30px -12px rgba(36, 22, 17, 0.18)',
        lift: '0 30px 70px -25px rgba(36, 22, 17, 0.35)',
      },
      backgroundImage: {
        grain: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.035'/%3E%3C/svg%3E\")",
      },
      keyframes: {
        steam: {
          '0%': { transform: 'translateY(0) scaleX(1)', opacity: '0' },
          '15%': { opacity: '0.55' },
          '50%': { transform: 'translateY(-45%) scaleX(1.3)', opacity: '0.35' },
          '100%': { transform: 'translateY(-100%) scaleX(0.8)', opacity: '0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-14px) rotate(2deg)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        steam1: 'steam 4.5s ease-in-out infinite',
        steam2: 'steam 4.5s ease-in-out infinite 1.5s',
        steam3: 'steam 4.5s ease-in-out infinite 3s',
        float: 'float 6s ease-in-out infinite',
        floatSlow: 'floatSlow 8s ease-in-out infinite',
        marquee: 'marquee 28s linear infinite',
      },
    },
  },
  plugins: [],
};
