import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Brand Colors - Warm Orange Scale
        primary: {
          DEFAULT: '#F2930D',
          50: '#FEF4E2',
          100: '#FDE9C6',
          200: '#FCD28D',
          300: '#FABC54',
          400: '#F9A61B',
          500: '#F2930D', // Brand Base
          600: '#C27306',
          700: '#915604',
          800: '#613903',
          900: '#301D01',
          foreground: '#1C160D',
          // alias used in markup for hover states
          hover: '#C27306',
        },
        // Secondary/Accent - Deep Teal for contrast
        secondary: {
          DEFAULT: '#0F766E',
          50: '#F0FDFA',
          500: '#14B8A6',
          900: '#134E4A',
        },
        // Background & Surfaces (Warm/Stone Scale)
        background: {
          light: '#FAFAF9', // Stone 50
          dark: '#0C0A09', // Stone 950
        },
        surface: {
          light: '#FFFFFF',
          dim: '#F5F5F4', // Stone 100
          dark: '#1C1917', // Stone 900
          'dark-dim': '#292524', // Stone 800
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'sans-serif'],
        body: ['var(--font-body)', 'sans-serif'],
        work: ['var(--font-work)', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 20px -5px rgba(242, 147, 13, 0.3)',
        'glow-lg': '0 0 40px -10px rgba(242, 147, 13, 0.4)',
        card: '0 2px 10px -2px rgba(28, 25, 23, 0.05)',
        'card-hover':
          '0 20px 25px -5px rgba(28, 25, 23, 0.1), 0 10px 10px -5px rgba(28, 25, 23, 0.04)',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'slide-up': 'slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'slide-up-delay': 'slideUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.2s forwards',
        float: 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        shimmer: 'shimmer 2s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(40px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-15px)' },
        },
        shimmer: {
          from: { backgroundPosition: '0 0' },
          to: { backgroundPosition: '-200% 0' },
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
    require('@tailwindcss/container-queries'),
  ],
};

export default config;
