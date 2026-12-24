/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: 'var(--navy)',
        teal: 'var(--teal)',
        steel: 'var(--steel)',
        cloud: 'var(--cloud)',
        midnight: 'var(--midnight)',
        surface: 'var(--surface)',
        text: 'var(--text)',
        muted: 'var(--muted)',
      },
      fontFamily: {
        display: ['var(--font-display)', 'sans-serif'],
        body: ['var(--font-body)', 'sans-serif'],
        accent: ['var(--font-accent)', 'Georgia', 'serif'],
      },
      backgroundImage: {
        'brand-grad': 'var(--grad)',
      },
      boxShadow: {
        'brand-glow': 'var(--glow)',
        'brand-glow-lg': '0 20px 60px rgba(44, 62, 93, 0.35)',
      },
      borderRadius: {
        'sm': 'var(--r-sm)',
        'md': 'var(--r-md)',
        'lg': 'var(--r-lg)',
        'pill': 'var(--r-pill)',
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '30': '7.5rem',
      },
      letterSpacing: {
        'eyebrow': '0.18em',
      }
    },
  },
  plugins: [],
}
