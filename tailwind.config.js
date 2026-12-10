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
        gradient: 'linear-gradient(135deg, #3b82f6, #06b6d4)',
        'gradient-text': 'linear-gradient(135deg, #60a5fa, #06b6d4)',
        'gradient-glow': 'linear-gradient(135deg, rgba(59,130,246,0.15), rgba(6,182,212,0.15))',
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
      spacing: {
        nav: '72px',
      },
      transitionTimingFunction: {
        'ease-out': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'ease-spring': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
      boxShadow: {
        card: '0 0 20px rgba(59, 130, 246, 0.25), 0 0 60px rgba(59, 130, 246, 0.1)',
        'card-hover': '0 0 30px rgba(59, 130, 246, 0.4), 0 0 80px rgba(59, 130, 246, 0.15)',
        dashboard: '0 30px 80px rgba(0,0,0,0.45), 0 0 100px rgba(59,130,246,0.04)',
      },
      animation: {
        'reveal-up': 'reveal-up 1s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'reveal-left': 'reveal-left 1s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'reveal-right': 'reveal-right 1s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'reveal-scale': 'reveal-scale 1s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'reveal-blur': 'reveal-blur 1s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'orbit-spin': 'orbit-spin 8s linear infinite',
        'pulse-dot': 'pulse-dot 2s ease-in-out infinite',
        'scroll-pulse': 'scroll-pulse 2s ease-in-out infinite',
        'typing-bounce': 'typing-bounce 1s ease-in-out infinite',
        'wpp-msg-in': 'wpp-msg-in 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
      keyframes: {
        'reveal-up': {
          '0%': { opacity: '0', transform: 'translateY(110%)', filter: 'blur(4px)' },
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
        'reveal-blur': {
          '0%': { opacity: '0', filter: 'blur(12px)' },
          '100%': { opacity: '1', filter: 'blur(0)' },
        },
        'orbit-spin': {
          to: { transform: 'rotate(360deg)' },
        },
        'pulse-dot': {
          '0%, 100%': { opacity: '1', boxShadow: '0 0 0 0 rgba(34, 197, 94, 0.4)' },
          '50%': { opacity: '0.8', boxShadow: '0 0 0 6px rgba(34, 197, 94, 0)' },
        },
        'scroll-pulse': {
          '0%, 100%': { opacity: '1', height: '48px' },
          '50%': { opacity: '0.3', height: '32px' },
        },
        'typing-bounce': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-4px)' },
        },
        'wpp-msg-in': {
          '0%': { opacity: '0', transform: 'translateY(12px) scale(0.95)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
      },
    },
  },
  plugins: [],
}

