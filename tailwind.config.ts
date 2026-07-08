import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Preserved Partrac brand palette (extracted from live site + logo)
        slate: {
          DEFAULT: '#333f48', // brand primary dark
          900: '#20272d',
          800: '#2a333a',
          700: '#333f48',
          600: '#4a5761',
          500: '#7a8896',
        },
        coral: {
          DEFAULT: '#ff585d', // brand accent
          600: '#e85156',
          700: '#c9444a',
        },
        sun: {
          DEFAULT: '#f1d521', // secondary accent
        },
        teal: {
          light: '#87c9cd', // logo wave light
          DEFAULT: '#3f8b95',
          mid: '#22707b',
          deep: '#0a5763', // logo wave deep / abyss
          abyss: '#053640',
        },
        mist: '#dde4e3',
        paper: '#f7f8f9',
      },
      fontFamily: {
        display: ['"Bebas Neue"', '"Bebas Kai"', 'Impact', 'sans-serif'],
        sans: ['Montserrat', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        display: '0.01em',
        eyebrow: '0.28em',
      },
      maxWidth: {
        edge: '90rem',
      },
      spacing: {
        edge: 'clamp(1.25rem, 5vw, 6rem)',
      },
      transitionTimingFunction: {
        premium: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        'gradient-pan': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        },
      },
      animation: {
        'gradient-pan': 'gradient-pan 14s ease infinite',
      },
    },
  },
  plugins: [],
} satisfies Config
