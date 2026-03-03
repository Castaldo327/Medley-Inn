import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
      // Add these if your project uses a src/ folder
      './src/app/**/*.{js,ts,jsx,tsx,mdx}',
      './src/components/**/*.{js,ts,jsx,tsx,mdx}',
      './src/lib/**/*.{js,ts,jsx,tsx,mdx}',
      './src/data/**/*.{js,ts,jsx,tsx,mdx}',

      // Keep these just in case any files live in the root
      './app/**/*.{js,ts,jsx,tsx,mdx}',
      './components/**/*.{js,ts,jsx,tsx,mdx}',
      './lib/**/*.{js,ts,jsx,tsx,mdx}',
      './data/**/*.{js,ts,jsx,tsx,mdx}',
    ],
  theme: {
    extend: {
      // ─── Brand Colors ─────────────────────────────────────────────────────────
      // Mapping these to your CSS variables ensures the "Grain" overlay and 
      // design tokens from globals.css work perfectly.
      colors: {
        brand: {
          cream:     'var(--color-cream)',
          parchment: 'var(--color-parchment)',
          'parchment-dark': 'var(--color-parchment-dark)',
          sage:      'var(--color-sage)',
          'sage-dark': 'var(--color-sage-dark)',
          'sage-light': 'var(--color-sage-light)',
          bark:      'var(--color-bark)',
          'bark-light': 'var(--color-bark-light)',
          stone:     'var(--color-stone)',
          gold:      'var(--color-gold)',
          'gold-light': 'var(--color-gold-light)',
          charcoal:  'var(--color-charcoal)',
        },
      },

      // ─── Typography ───────────────────────────────────────────────────────────
      fontFamily: {
        display:  ['var(--font-display)', 'Georgia', 'serif'],
        serif:    ['var(--font-serif)', 'Georgia', 'serif'],
        sans:     ['var(--font-sans)', 'system-ui', 'sans-serif'],
      },
      
      // ... (Rest of your spacing, keyframes, and animations are perfect)
      
      boxShadow: {
        'warm-sm':  'var(--shadow-warm-sm)',
        'warm':     'var(--shadow-warm)',
        'warm-lg':  'var(--shadow-warm-lg)',
        'warm-xl':  'var(--shadow-warm-xl)',
      },
    },
  },
  plugins: [],
};

export default config;