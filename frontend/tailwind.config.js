/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // FOSSEE brand palette
        fossee: {
          orange:  '#F26522',
          'orange-light': '#FF8C42',
          'orange-dark': '#C94E0E',
          blue:    '#1A3A5C',
          'blue-mid': '#2B5A8A',
          'blue-light': '#4A90C4',
          cream:   '#FDF6EC',
          slate:   '#F0F4F8',
        },
        // Semantic aliases used throughout the app
        brand: {
          primary:   '#F26522',
          secondary: '#1A3A5C',
          accent:    '#4A90C4',
          bg:        '#FDF6EC',
          surface:   '#FFFFFF',
          muted:     '#F0F4F8',
          border:    '#E2E8F0',
          text:      '#1A2B3C',
          'text-muted': '#64748B',
        },
        status: {
          pending:  '#F59E0B',
          accepted: '#10B981',
          rejected: '#EF4444',
          upcoming: '#3B82F6',
          completed:'#6B7280',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body:    ['"DM Sans"', 'system-ui', 'sans-serif'],
        mono:    ['"JetBrains Mono"', 'monospace'],
      },
      fontSize: {
        // Mobile-first scale — base is 16px so nothing falls below readable
        xs:   ['0.75rem',  { lineHeight: '1.125rem' }],
        sm:   ['0.875rem', { lineHeight: '1.375rem' }],
        base: ['1rem',     { lineHeight: '1.625rem' }],
        lg:   ['1.125rem', { lineHeight: '1.75rem'  }],
        xl:   ['1.25rem',  { lineHeight: '1.875rem' }],
        '2xl':['1.5rem',   { lineHeight: '2rem'     }],
        '3xl':['1.875rem', { lineHeight: '2.375rem' }],
        '4xl':['2.25rem',  { lineHeight: '2.75rem'  }],
        '5xl':['3rem',     { lineHeight: '3.5rem'   }],
      },
      spacing: {
        // Extra spacing tokens useful for touch targets
        '18': '4.5rem',
        '22': '5.5rem',
        '88': '22rem',
        '112': '28rem',
        '128': '32rem',
      },
      minHeight: {
        'touch': '44px',   // Minimum accessible tap target
        'touch-lg': '52px',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      boxShadow: {
        'card':     '0 2px 16px 0 rgba(26,58,92,0.08)',
        'card-hover':'0 8px 32px 0 rgba(26,58,92,0.14)',
        'orange':   '0 4px 20px 0 rgba(242,101,34,0.30)',
        'nav':      '0 2px 12px 0 rgba(26,58,92,0.10)',
      },
      animation: {
        'fade-in':     'fadeIn 0.4s ease-out both',
        'slide-up':    'slideUp 0.45s ease-out both',
        'slide-right': 'slideRight 0.35s ease-out both',
        'pulse-soft':  'pulseSoft 2s ease-in-out infinite',
        'skeleton':    'skeleton 1.4s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          from: { opacity: '0' },
          to:   { opacity: '1' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(18px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        slideRight: {
          from: { opacity: '0', transform: 'translateX(-16px)' },
          to:   { opacity: '1', transform: 'translateX(0)' },
        },
        pulseSoft: {
          '0%,100%': { opacity: '1' },
          '50%':     { opacity: '0.6' },
        },
        skeleton: {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition:  '200% 0' },
        },
      },
      backgroundImage: {
        'skeleton-shimmer':
          'linear-gradient(90deg, #f0f4f8 25%, #e2e8f0 50%, #f0f4f8 75%)',
        'hero-gradient':
          'linear-gradient(135deg, #1A3A5C 0%, #2B5A8A 50%, #1A3A5C 100%)',
        'orange-gradient':
          'linear-gradient(135deg, #F26522 0%, #FF8C42 100%)',
      },
      screens: {
        // Keep default breakpoints, add a very small one for < 360px phones
        'xs': '360px',
        'sm': '640px',
        'md': '768px',
        'lg': '1024px',
        'xl': '1280px',
        '2xl': '1536px',
      },
    },
  },
  plugins: [],
}