/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#0D1B3E',
          900: '#1A2C5B',
          800: '#1F3470',
          700: '#243d85',
        },
        crimson: {
          DEFAULT: '#9B2335',
          dark: '#7a1a28',
          light: '#b83040',
        },
        gold: {
          200: '#F0D080',
          300: '#E8C060',
          400: '#D4A843',
          500: '#B8902E',
          600: '#9a7520',
        },
        sand: {
          DEFAULT: '#F5EDD6',
          dark: '#EDE0C0',
        },
        wave: '#2E6EA6',
      },
      fontFamily: {
        pirata: ['"Pirata One"', 'cursive'],
        jakarta: ['"Plus Jakarta Sans"', 'sans-serif'],
        mono: ['"Space Mono"', 'monospace'],
      },
      backgroundImage: {
        'hero-radial': 'radial-gradient(ellipse at 50% 40%, #1F3470 0%, #0D1B3E 70%)',
        'gold-shine': 'linear-gradient(135deg, #F0D080 0%, #D4A843 50%, #B8902E 100%)',
        'ocean-depth': 'linear-gradient(180deg, #2E6EA6 0%, #1A2C5B 60%, #0D1B3E 100%)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 9s ease-in-out infinite',
        'wave': 'wave 8s linear infinite',
        'wave-slow': 'wave 12s linear infinite',
        'glow-pulse': 'glowPulse 3s ease-in-out infinite',
        'star-twinkle': 'twinkle 4s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
        'fade-in-up': 'fadeInUp 0.6s ease forwards',
        'count-flip': 'countFlip 0.3s ease',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        wave: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        glowPulse: {
          '0%, 100%': { opacity: '0.6', filter: 'blur(20px)' },
          '50%': { opacity: '1', filter: 'blur(30px)' },
        },
        twinkle: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.3', transform: 'scale(0.7)' },
        },
        fadeInUp: {
          from: { opacity: '0', transform: 'translateY(30px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        countFlip: {
          '0%': { transform: 'translateY(-10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
      boxShadow: {
        'gold': '0 0 30px rgba(212, 168, 67, 0.3)',
        'gold-lg': '0 0 60px rgba(212, 168, 67, 0.4)',
        'navy': '0 8px 32px rgba(13, 27, 62, 0.5)',
        'crimson': '0 0 30px rgba(155, 35, 53, 0.3)',
        'glass': '0 8px 32px rgba(0,0,0,0.3)',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}
