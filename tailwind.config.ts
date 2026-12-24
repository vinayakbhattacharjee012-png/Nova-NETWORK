import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        void: '#05070e',
        navy: {
          950: '#070a14',
          900: '#0b1020',
          850: '#10162a',
          800: '#151d36',
          700: '#1e2949',
        },
        nova: {
          purple: '#7c5cff',
          violet: '#9b7cff',
          blue: '#3b82f6',
          cyan: '#22d3ee',
          indigo: '#5b5ef4',
        },
        surface: {
          DEFAULT: 'rgba(16, 22, 42, 0.72)',
          elevated: 'rgba(21, 29, 54, 0.85)',
          border: 'rgba(148, 163, 220, 0.14)',
          borderHover: 'rgba(124, 92, 255, 0.42)',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['var(--font-space-grotesk)', 'var(--font-inter)', 'sans-serif'],
        mono: ['var(--font-jetbrains-mono)', 'ui-monospace', 'monospace'],
      },
      backgroundImage: {
        'nova-radial':
          'radial-gradient(60% 50% at 50% 0%, rgba(124, 92, 255, 0.18) 0%, rgba(59, 130, 246, 0.08) 40%, rgba(5, 7, 14, 0) 75%)',
        'nova-gradient': 'linear-gradient(135deg, #7c5cff 0%, #3b82f6 100%)',
        'nova-subtle':
          'linear-gradient(180deg, rgba(124, 92, 255, 0.08) 0%, rgba(16, 22, 42, 0.4) 100%)',
        'grid-pattern':
          'linear-gradient(to right, rgba(148, 163, 220, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 220, 0.05) 1px, transparent 1px)',
      },
      boxShadow: {
        'nova-glow': '0 0 40px -12px rgba(124, 92, 255, 0.45)',
        'nova-card': '0 10px 30px -15px rgba(0, 0, 0, 0.7)',
        'nova-card-hover': '0 20px 45px -18px rgba(124, 92, 255, 0.25)',
      },
      animation: {
        'fade-in': 'fadeIn 0.35s ease-out both',
        'slide-up': 'slideUp 0.45s cubic-bezier(0.16, 1, 0.3, 1) both',
        'shimmer': 'shimmer 1.6s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
