/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        canvas: '#F8FAFC',
        navy: {
          DEFAULT: '#0F172A',
          light: '#1E293B',
        },
        amberbi: {
          DEFAULT: '#F59E0B',
          dark: '#D97706',
          soft: '#FEF3C7',
        },
        tealbi: {
          DEFAULT: '#0D9488',
          dark: '#0F766E',
          soft: '#CCFBF1',
        },
      },
      boxShadow: {
        bento: '0 1px 2px 0 rgba(15, 23, 42, 0.04)',
        'bento-hover': '0 10px 28px -8px rgba(15, 23, 42, 0.08)',
      },
    },
  },
  plugins: [],
};
