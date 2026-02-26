/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      // ============================================
      // CORPORATE COLOR PALETTE
      // Inspired by M2i Formation - Professional, Trusted, Authoritative
      // ============================================
      colors: {
        // PRIMARY: Institutional Navy Blue
        // Replaces light SaaS blue with darker, more formal authority
        primary: {
          50: '#f0f3f8',   // Lightest: backgrounds
          100: '#dce4f0',  // Light: hover states
          200: '#b8cce1',  // Lighter: secondary
          300: '#8fa7c7',  // Medium-light
          400: '#5a7ba8',  // Medium
          500: '#2d5a8c',  // MAIN: Dark institutional blue
          600: '#1f4471',  // Dark: hover primary
          700: '#163456',  // Darker: active/press
          800: '#0f2438',  // Darkest: focus/text
          900: '#0a1820',  // Super dark
        },

        // SECONDARY: Corporate Teal (accent)
        // Complements navy with professional warmth
        secondary: {
          50: '#f0faf8',
          100: '#d4eff0',
          200: '#a3e4e7',
          300: '#6dd4d8',
          400: '#35bbc3',
          500: '#1a9faa',  // MAIN
          600: '#127a87',
          700: '#0d5a68',
          800: '#084551',
          900: '#062f38',
        },

        // SUCCESS: Professional Green
        // Slightly muted for enterprise credibility
        success: {
          50: '#f0faf5',
          100: '#d9f3e6',
          200: '#acdfcc',
          300: '#7ac8ab',
          400: '#45aa7e',
          500: '#2a8f62',  // MAIN
          600: '#1e6b4b',
          700: '#164f37',
          800: '#0f3627',
          900: '#0a241a',
        },

        // WARNING: Corporate Amber
        warning: {
          50: '#fffbeb',
          100: '#fef3c7',
          200: '#fce089',
          300: '#fccf4b',
          400: '#fab83f',
          500: '#f59f1f',  // MAIN
          600: '#d97706',
          700: '#b45309',
          800: '#92400e',
          900: '#78350f',
        },

        // ERROR: Institutional Red
        error: {
          50: '#fef2f2',
          100: '#fde8e8',
          200: '#fcc8c8',
          300: '#f89898',
          400: '#f15f5f',
          500: '#e52222',  // MAIN
          600: '#b91c1c',
          700: '#991b1b',
          800: '#7f1d1d',
          900: '#5f0f0f',
        },

        // NEUTRAL: Professional Grays
        neutral: {
          50: '#fafaf9',
          100: '#f5f5f4',
          200: '#e8e8e7',
          300: '#d7d7d5',
          400: '#a8a8a4',
          500: '#78776f',
          600: '#57524f',
          700: '#423f3b',
          800: '#292725',
          900: '#1a1815',
        },
      },

      // ============================================
      // BORDER RADIUS: Premium, Intentional
      // ============================================
      borderRadius: {
        // xs/sm: Small UI elements (badges)
        xs: '4px',
        
        // base/sm: Buttons - slightly pill-shaped, professional
        sm: '8px',
        
        // md: Medium - cards, modals (smooth premium feel)
        md: '12px',
        
        // lg: Large - major components
        lg: '16px',
        
        // xl: Extra large - containers
        xl: '20px',
        
        // full: Fully rounded (badges, avatars only)
        full: '9999px',
        
        // Enterprise pill buttons
        pill: '28px',
      },

      // ============================================
      // TYPOGRAPHY: Hierarchy & Authority
      // ============================================
      fontSize: {
        // Display sizes
        'display-lg': ['3.5rem', { lineHeight: '1.1', letterSpacing: '-0.02em', fontWeight: '700' }],
        'display-md': ['2.8rem', { lineHeight: '1.15', letterSpacing: '-0.015em', fontWeight: '700' }],
        'display-sm': ['2.2rem', { lineHeight: '1.2', letterSpacing: '-0.01em', fontWeight: '700' }],
        
        // Heading sizes - with letter-spacing for authority
        'heading-xl': ['2rem', { lineHeight: '1.3', letterSpacing: '-0.005em', fontWeight: '600' }],
        'heading-lg': ['1.75rem', { lineHeight: '1.35', letterSpacing: '0em', fontWeight: '600' }],
        'heading-md': ['1.5rem', { lineHeight: '1.4', letterSpacing: '0.01em', fontWeight: '600' }],
        'heading-sm': ['1.25rem', { lineHeight: '1.5', letterSpacing: '0.015em', fontWeight: '600' }],
        
        // Body & UI text
        'body-lg': ['1.125rem', { lineHeight: '1.7', fontWeight: '400' }],
        'body-md': ['1rem', { lineHeight: '1.6', fontWeight: '400' }],
        'body-sm': ['0.875rem', { lineHeight: '1.5', fontWeight: '400' }],
        
        // UI metadata - uppercase subtle labels
        'label-lg': ['0.875rem', { lineHeight: '1.4', letterSpacing: '0.04em', fontWeight: '600', textTransform: 'uppercase' }],
        'label-md': ['0.75rem', { lineHeight: '1.3', letterSpacing: '0.05em', fontWeight: '600', textTransform: 'uppercase' }],
        'label-sm': ['0.6875rem', { lineHeight: '1.2', letterSpacing: '0.06em', fontWeight: '700', textTransform: 'uppercase' }],
      },

      fontFamily: {
        sans: ['"Inter"', '"Segoe UI"', '"Helvetica Neue"', 'system-ui', 'sans-serif'],
        serif: ['"Georgia"', 'serif'],
        mono: ['"Fira Code"', '"Courier New"', 'monospace'],
      },

      fontWeight: {
        thin: '100',
        extralight: '200',
        light: '300',
        normal: '400',
        medium: '500',
        semibold: '600',
        bold: '700',
        extrabold: '800',
        black: '900',
      },

      // ============================================
      // SPACING: Enterprise Rhythm (4px base unit)
      // ============================================
      spacing: {
        // Base unit: 4px
        0: '0',
        1: '0.25rem',    // 4px
        2: '0.5rem',     // 8px
        3: '0.75rem',    // 12px
        4: '1rem',       // 16px
        5: '1.25rem',    // 20px
        6: '1.5rem',     // 24px
        7: '1.75rem',    // 28px
        8: '2rem',       // 32px
        9: '2.25rem',    // 36px
        10: '2.5rem',    // 40px
        12: '3rem',      // 48px
        14: '3.5rem',    // 56px
        16: '4rem',      // 64px
        20: '5rem',      // 80px
        24: '6rem',      // 96px
        28: '7rem',      // 112px
        32: '8rem',      // 128px
        36: '9rem',      // 144px
        40: '10rem',     // 160px
        44: '11rem',     // 176px
        48: '12rem',     // 192px
        52: '13rem',     // 208px
        56: '14rem',     // 224px
        60: '15rem',     // 240px
        64: '16rem',     // 256px
        72: '18rem',     // 288px
        80: '20rem',     // 320px
        96: '24rem',     // 384px
      },

      // ============================================
      // CONTAINER WIDTHS: Dashboard & Landing
      // ============================================
      maxWidth: {
        // Mobile-first containers
        'container-sm': '28rem',    // 448px - mobile
        'container-md': '42rem',    // 672px - tablet config forms
        'container-lg': '56rem',    // 896px - narrow content
        'container-xl': '80rem',    // 1280px - dashboard default
        'container-2xl': '96rem',   // 1536px - wide dashboard
        
        // Role-specific
        'landing-content': '72rem',  // 1152px - landing page max width
        'dashboard-main': '85rem',   // dashboard with sidebar
      },

      // ============================================
      // SHADOWS: Enterprise Depth
      // ============================================
      boxShadow: {
        // Subtle elevation system
        'sm': '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        'base': '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
        'md': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        'lg': '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
        'xl': '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
        '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
        
        // Focus ring for enterprise accessibility
        'focus': '0 0 0 3px rgba(45, 90, 140, 0.1), 0 0 0 5px rgba(45, 90, 140, 0.3)',
        'focus-ring': '0 0 0 3px rgba(255, 255, 255), 0 0 0 5px rgba(45, 90, 140, 0.5)',
      },

      // ============================================
      // TRANSITIONS: Smooth, Professional
      // ============================================
      transitionDuration: {
        'ultra-fast': '100ms',
        'fast': '150ms',
        'base': '200ms',
        'slow': '300ms',
        'slower': '500ms',
      },

      transitionTimingFunction: {
        'enterprise': 'cubic-bezier(0.4, 0, 0.2, 1)',
        'smooth': 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
      },

      // ============================================
      // GRADIENTS: Subtle, Professional
      // ============================================
      backgroundImage: {
        // Subtle directional gradients
        'gradient-primary': 'linear-gradient(135deg, var(--tw-gradient-stops))',
        'gradient-authority': 'linear-gradient(to right, #2d5a8c, #1a9faa)',
        'gradient-success': 'linear-gradient(to right, #2a8f62, #1a9faa)',
      },

      // ============================================
      // CUSTOM UTILITIES FOR ENTERPRISE
      // ============================================
      opacity: {
        6: '0.06',
        15: '0.15',
        35: '0.35',
        65: '0.65',
      },
    },
  },

  // ============================================
  // PLUGINS & EXTENSIONS
  // ============================================
  plugins: [
    // Custom component classes for atomic design
    function({ addComponents, theme }) {
      addComponents({
        // ───── BUTTON COMPONENTS ─────
        '.btn-primary': {
          '@apply': 'px-6 py-2.5 bg-primary-500 text-white rounded-pill font-semibold text-body-md shadow-base transition-all duration-fast ease-smooth hover:bg-primary-600 active:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-300 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed',
        },
        '.btn-secondary': {
          '@apply': 'px-6 py-2.5 bg-neutral-100 text-neutral-800 rounded-pill font-semibold text-body-md border border-neutral-300 shadow-sm transition-all duration-fast ease-smooth hover:bg-neutral-200 active:bg-neutral-300 focus:outline-none focus:ring-2 focus:ring-neutral-400 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed',
        },
        '.btn-tertiary': {
          '@apply': 'px-6 py-2.5 text-primary-600 rounded-pill font-semibold text-body-md transition-all duration-fast ease-smooth hover:bg-primary-50 active:bg-primary-100 focus:outline-none focus:ring-2 focus:ring-primary-300 focus:ring-offset-0 disabled:opacity-50 disabled:cursor-not-allowed',
        },
        '.btn-danger': {
          '@apply': 'px-6 py-2.5 bg-error-500 text-white rounded-pill font-semibold text-body-md shadow-base transition-all duration-fast ease-smooth hover:bg-error-600 active:bg-error-700 focus:outline-none focus:ring-2 focus:ring-error-300 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed',
        },
        '.btn-small': {
          '@apply': 'px-4 py-1.5 text-body-sm font-medium rounded-sm',
        },

        // ───── CARD COMPONENTS ─────
        '.card': {
          '@apply': 'bg-white rounded-md border border-neutral-200 shadow-sm p-6',
        },
        '.card-elevated': {
          '@apply': 'bg-white rounded-md border border-neutral-200 shadow-md p-6',
        },
        '.card-interactive': {
          '@apply': 'bg-white rounded-md border border-neutral-200 shadow-sm p-6 cursor-pointer transition-all duration-fast ease-smooth hover:shadow-lg hover:border-primary-200 active:shadow-md',
        },
        '.card-dashboard': {
          '@apply': 'bg-white rounded-lg border border-neutral-150 shadow-sm p-8 transition-all duration-base ease-smooth',
        },

        // ───── TYPOGRAPHY COMPONENTS ─────
        '.h1': {
          '@apply': 'text-display-lg font-bold text-neutral-900',
        },
        '.h2': {
          '@apply': 'text-heading-xl font-bold text-neutral-900',
        },
        '.h3': {
          '@apply': 'text-heading-lg font-semibold text-neutral-900',
        },
        '.h4': {
          '@apply': 'text-heading-md font-semibold text-neutral-800',
        },
        '.h5': {
          '@apply': 'text-heading-sm font-semibold text-neutral-800',
        },
        '.label-uppercase': {
          '@apply': 'text-label-md text-neutral-600',
        },

        // ───── CONTAINER COMPONENTS ─────
        '.container-dashboard': {
          '@apply': 'max-w-container-xl mx-auto px-6 py-8',
        },
        '.container-landing': {
          '@apply': 'max-w-landing-content mx-auto px-6 py-12',
        },
        '.container-form': {
          '@apply': 'max-w-container-md mx-auto px-6 py-8',
        },

        // ───── INPUT & FORM COMPONENTS ─────
        '.input-base': {
          '@apply': 'w-full px-4 py-2.5 rounded-sm border border-neutral-300 text-body-md font-normal transition-all duration-fast focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-primary-400 focus:shadow-focus',
        },
        '.input-error': {
          '@apply': 'border-error-500 focus:ring-error-400 focus:border-error-500',
        },
        '.input-disabled': {
          '@apply': 'bg-neutral-50 text-neutral-500 cursor-not-allowed',
        },

        // ───── BADGE COMPONENTS ─────
        '.badge-primary': {
          '@apply': 'inline-flex items-center px-3 py-1 rounded-full text-label-sm bg-primary-100 text-primary-700',
        },
        '.badge-success': {
          '@apply': 'inline-flex items-center px-3 py-1 rounded-full text-label-sm bg-success-100 text-success-700',
        },
        '.badge-warning': {
          '@apply': 'inline-flex items-center px-3 py-1 rounded-full text-label-sm bg-warning-100 text-warning-700',
        },
        '.badge-error': {
          '@apply': 'inline-flex items-center px-3 py-1 rounded-full text-label-sm bg-error-100 text-error-700',
        },
      });
    },
  ],
};
