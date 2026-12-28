/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  // No toque, o hover ficaria preso depois do dedo sair
  future: { hoverOnlyWhenSupported: true },
  content: ['./src/components/**/*.{js,ts,jsx,tsx,mdx}', './src/app/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      // Os valores de cada tema ficam em src/app/globals.css
      colors: {
        page: 'var(--page)',
        surface: 'var(--surface)',
        ink: 'var(--ink)',
        muted: 'var(--muted)',
        line: 'var(--line)',
        orange: 'var(--orange)',
        'orange-ink': 'var(--orange-ink)',
        amber: 'var(--amber)',
        teal: 'var(--teal)',
      },
      fontFamily: {
        sans: ['var(--font-archivo)', 'system-ui', 'sans-serif'],
      },
      transitionTimingFunction: {
        fluid: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
};
