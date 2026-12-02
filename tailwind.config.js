/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        charcoal: {
          DEFAULT: '#16191D',
          light: '#1F242A',
          lighter: '#2A3038',
          dark: '#101215',
          border: '#363D47',
        },
        warmWhite: {
          DEFAULT: '#FAF8F5',
          pure: '#FFFFFF',
          muted: '#F2EDE4',
          subtle: '#E8E2D5',
        },
        gold: {
          DEFAULT: '#C5A059',
          light: '#D9B774',
          lighter: '#E8CE99',
          dark: '#A6823D',
          bronze: '#7E5B2E',
          deepBronze: '#563C1B',
          muted: 'rgba(197, 160, 89, 0.16)',
          glow: 'rgba(217, 183, 116, 0.35)',
        },
        bronze: {
          DEFAULT: '#7E5B2E',
          light: '#98703B',
          dark: '#563C1B',
          muted: 'rgba(126, 91, 46, 0.18)',
        },
        softGrey: {
          DEFAULT: '#EDE9E1',
          dark: '#C8C2B6',
          muted: '#8F897D',
        },
      },
      fontFamily: {
        heading: ['Montserrat', 'sans-serif'],
        sans: ['Montserrat', 'sans-serif'],
        mono: ['Montserrat', 'sans-serif'],
      },
      letterSpacing: {
        architectural: '0.14em',
        wideArch: '0.22em',
      },
      boxShadow: {
        'architectural': '0 20px 50px -12px rgba(22, 25, 29, 0.08)',
        'architectural-dark': '0 24px 60px -12px rgba(0, 0, 0, 0.55)',
        'gold-glow': '0 0 32px -4px rgba(197, 160, 89, 0.35)',
        'bronze-glow': '0 0 28px -4px rgba(126, 91, 46, 0.3)',
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #E8CE99 0%, #D9B774 35%, #C5A059 70%, #98703B 100%)',
        'gold-metallic': 'linear-gradient(180deg, #F0DBB0 0%, #D9B774 45%, #B38944 80%, #7E5B2E 100%)',
        'bronze-gradient': 'linear-gradient(135deg, #98703B 0%, #7E5B2E 60%, #563C1B 100%)',
        'charcoal-gradient': 'linear-gradient(180deg, rgba(31, 36, 42, 0.95) 0%, rgba(22, 25, 29, 0.98) 100%)',
      },
    },
  },
  plugins: [],
};
