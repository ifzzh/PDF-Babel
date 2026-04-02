/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Academic luxury palette
        paper: {
          50: '#faf9f7',
          100: '#f5f3ef',
          200: '#e8e4dc',
          300: '#d4cfc4',
          400: '#b5aea0',
          500: '#9a9182',
          600: '#7f7569',
          700: '#675f56',
          800: '#554f48',
          900: '#4a4540',
        },
        ink: {
          50: '#f6f6f6',
          100: '#e7e7e7',
          200: '#d1d1d1',
          300: '#b0b0b0',
          400: '#888888',
          500: '#6d6d6d',
          600: '#5d5d5d',
          700: '#4f4f4f',
          800: '#454545',
          900: '#3d3d3d',
          950: '#1a1a1a',
        },
        amber: {
          50: '#fdf8f3',
          100: '#f9f0e6',
          200: '#f2dec8',
          300: '#e9c5a0',
          400: '#dea574',
          500: '#d4884d',
          600: '#c76e3e',
          700: '#a55734',
          800: '#85462f',
          900: '#6c3a29',
        },
        sage: {
          50: '#f6f7f5',
          100: '#e3e7e0',
          200: '#c7d0c2',
          300: '#a3b39d',
          400: '#7a9175',
          500: '#5c7358',
          600: '#485a45',
          700: '#3c4839',
          800: '#313a2f',
          900: '#293128',
        },
        rust: {
          400: '#c17c5b',
          500: '#a65d3c',
          600: '#8b4a30',
        }
      },
      fontFamily: {
        'display': ['Playfair Display', 'Georgia', 'serif'],
        'body': ['Source Sans 3', 'system-ui', 'sans-serif'],
        'mono': ['JetBrains Mono', 'monospace'],
        'ornament': ['Cormorant Garamond', 'serif'],
      },
      fontSize: {
        'display-xl': ['3.5rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'display-lg': ['2.5rem', { lineHeight: '1.15', letterSpacing: '-0.01em' }],
        'display-md': ['1.75rem', { lineHeight: '1.2' }],
        'display-sm': ['1.25rem', { lineHeight: '1.3' }],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      boxShadow: {
        'soft': '0 2px 20px -4px rgba(0, 0, 0, 0.08)',
        'lifted': '0 8px 40px -8px rgba(0, 0, 0, 0.12)',
        'inner-light': 'inset 0 1px 0 rgba(255, 255, 255, 0.6)',
        'glow-amber': '0 0 40px -10px rgba(212, 136, 77, 0.4)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'paper-texture': "url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22 opacity=%220.03%22/%3E%3C/svg%3E')",
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'shimmer': 'shimmer 2s infinite',
        'pulse-soft': 'pulseSoft 2s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.19, 1, 0.22, 1)',
        'out-quart': 'cubic-bezier(0.25, 1, 0.5, 1)',
      },
    },
  },
  plugins: [
    function({ addComponents, addUtilities }) {
      // Custom typographic utilities
      addComponents({
        '.typography-dropcap': {
          '&::first-letter': {
            float: 'left',
            fontFamily: 'Playfair Display, Georgia, serif',
            fontSize: '3.5rem',
            lineHeight: '0.8',
            paddingRight: '0.1em',
            fontWeight: '600',
            color: 'var(--tw-prose-body)',
          },
        },
        '.ornament': {
          position: 'relative',
          '&::before, &::after': {
            content: '"•"',
            position: 'absolute',
            top: '50%',
            transform: 'translateY(-50%)',
            color: '#d4a574',
            fontSize: '0.5em',
          },
          '&::before': {
            left: '-1.5em',
          },
          '&::after': {
            right: '-1.5em',
          },
        },
        '.baseline-grid': {
          backgroundImage: 'repeating-linear-gradient(transparent, transparent 23px, rgba(0,0,0,0.03) 23px, rgba(0,0,0,0.03) 24px)',
          backgroundSize: '100% 24px',
        },
      });

      // Custom utilities
      addUtilities({
        '.text-balance': {
          textWrap: 'balance',
        },
        '.font-optical-sizing': {
          fontOpticalSizing: 'auto',
        },
      });
    },
  ],
}
