/** @type {import('tailwindcss').Config} */
// Colours resolve through RGB channel variables (globals.css) so
// opacity modifiers like bg-navy/10, text-steel/70 always work.
const c = (name) => `rgb(var(--${name}-rgb) / <alpha-value>)`;

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: c('navy'),
        'navy-deep': c('navy-deep'),
        teal: c('teal'),
        'teal-vivid': c('teal-vivid'),
        'teal-deep': c('teal-deep'),
        steel: c('steel'),
        cloud: c('cloud'),
        midnight: c('midnight'),
        highlight: c('highlight'),
        surface: c('surface'),
        text: c('text'),
        muted: c('muted'),
        ink: c('ink'),
        ivory: c('ivory'),
        gold: c('gold'),
      },
      fontFamily: {
        display: ['Sora', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        // `font-heading` is used across pages — alias it to Sora.
        heading: ['Sora', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        body: ['DM Sans', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        accent: ['"Instrument Serif"', 'Georgia', 'serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
      },
      backgroundImage: {
        'brand-grad': 'var(--grad)',
        'brand-grad-hover': 'var(--grad-hover)',
        'soft-grad': 'var(--grad-soft)',
        'dark-grad': 'var(--grad-dark)',
      },
      boxShadow: {
        'brand-glow': 'var(--glow)',
        'brand-glow-lg': '0 22px 52px -16px rgba(20, 108, 126, 0.55)',
        card: 'var(--shadow-card)',
        lift: 'var(--shadow-lift)',
        nav: 'var(--shadow-nav)',
      },
      borderRadius: {
        sm: 'var(--r-sm)',
        md: 'var(--r-md)',
        lg: 'var(--r-lg)',
        card: '28px',
        pill: 'var(--r-pill)',
      },
      spacing: { 18: '4.5rem', 22: '5.5rem', 30: '7.5rem' },
      letterSpacing: { eyebrow: '0.18em' },
      transitionTimingFunction: {
        brand: 'cubic-bezier(0.16, 1, 0.3, 1)',
        'brand-in-out': 'cubic-bezier(0.76, 0, 0.24, 1)',
        spring: 'cubic-bezier(0.34, 1.4, 0.4, 1)',
      },
      animation: {
        marquee: 'marquee 32s linear infinite',
        'marquee-rev': 'marquee-rev 38s linear infinite',
        shimmer: 'shimmer 1.6s linear infinite',
        float: 'float 7s ease-in-out infinite',
        orb: 'orb 14s ease-in-out infinite alternate',
      },
      keyframes: {
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        'marquee-rev': { from: { transform: 'translateX(-50%)' }, to: { transform: 'translateX(0)' } },
        shimmer: { from: { backgroundPosition: '180% 0' }, to: { backgroundPosition: '-20% 0' } },
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
        orb: {
          from: { transform: 'translate3d(0,0,0) scale(1)' },
          to: { transform: 'translate3d(36px,-24px,0) scale(1.08)' },
        },
      },
    },
  },
  plugins: [],
};
