/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'bg-deep': '#030712',
        'bg-base': '#0a0f1e',
        'bg-surface': '#111827',
        'bg-card': 'rgba(15, 23, 42, 0.55)',
        'bg-card-hover': 'rgba(20, 30, 55, 0.7)',
        blue: '#3b82f6',
        'blue-light': '#60a5fa',
        cyan: '#06b6d4',
        purple: '#8b5cf6',
        green: '#22c55e',
        'gradient-text': 'linear-gradient(135deg, #60a5fa, #06b6d4)',
        'text-primary': '#f1f5f9',
        'text-secondary': '#94a3b8',
        'text-muted': '#64748b',
        border: 'rgba(148, 163, 184, 0.08)',
        'border-hover': 'rgba(148, 163, 184, 0.15)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      borderRadius: {
        sm: '8px',
        DEFAULT: '12px',
        lg: '16px',
        xl: '24px',
      },
      animation: {
        'reveal-up': 'reveal-up 1s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'reveal-left': 'reveal-left 1s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'reveal-right': 'reveal-right 1s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'reveal-scale': 'reveal-scale 1s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'orbit-spin': 'orbit-spin 8s linear infinite',
        'pulse-dot': 'pulse-dot 2s ease-in-out infinite',
      },
      keyframes: {
        'reveal-up': {
          '0%': { opacity: '0', transform: 'translateY(40px)', filter: 'blur(4px)' },
          '100%': { opacity: '1', transform: 'translateY(0)', filter: 'blur(0)' },
        },
        'reveal-left': {
          '0%': { opacity: '0', transform: 'translateX(-60px)', filter: 'blur(4px)' },
          '100%': { opacity: '1', transform: 'translateX(0)', filter: 'blur(0)' },
        },
        'reveal-right': {
          '0%': { opacity: '0', transform: 'translateX(60px)', filter: 'blur(4px)' },
          '100%': { opacity: '1', transform: 'translateX(0)', filter: 'blur(0)' },
        },
        'reveal-scale': {
          '0%': { opacity: '0', transform: 'scale(0.85)', filter: 'blur(6px)' },
          '100%': { opacity: '1', transform: 'scale(1)', filter: 'blur(0)' },
        },
        'orbit-spin': {
          to: { transform: 'rotate(360deg)' },
        },
        'pulse-dot': {
          '0%, 100%': { opacity: '1', boxShadow: '0 0 0 0 rgba(34, 197, 94, 0.4)' },
          '50%': { opacity: '0.8', boxShadow: '0 0 0 6px rgba(34, 197, 94, 0)' },
        },
      },
    },
  },
  plugins: [],
}

