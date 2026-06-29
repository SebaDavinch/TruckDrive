/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx,js,jsx}'],
  theme: {
    extend: {
      colors: {
        accent:          'var(--accent)',
        'accent-hover':  'var(--accent-hover)',
        page:            'var(--bg-page)',
        card:            'var(--surface-card)',
        sunken:          'var(--surface-sunken)',
        'text-strong':   'var(--text-strong)',
        'text-body':     'var(--text-body)',
        'text-muted':    'var(--text-muted)',
        'text-faint':    'var(--text-faint)',
        border:          'var(--border-subtle)',
        'border-strong': 'var(--border-strong)',
        ink: {
          900: 'var(--ink-900)', 800: 'var(--ink-800)', 700: 'var(--ink-700)',
          600: 'var(--ink-600)', 500: 'var(--ink-500)', 400: 'var(--ink-400)',
          300: 'var(--ink-300)', 200: 'var(--ink-200)', 150: 'var(--ink-150)',
          100: 'var(--ink-100)', 50:  'var(--ink-50)',  25:  'var(--ink-25)',
        },
        orange: {
          700: 'var(--orange-700)', 600: 'var(--orange-600)', 500: 'var(--orange-500)',
          400: 'var(--orange-400)', 300: 'var(--orange-300)', 200: 'var(--orange-200)',
          100: 'var(--orange-100)', 50:  'var(--orange-50)',
        },
        green:  { 600: 'var(--green-600)',  500: 'var(--green-500)',  100: 'var(--green-100)' },
        blue:   { 600: 'var(--blue-600)',   500: 'var(--blue-500)',   100: 'var(--blue-100)' },
        amber:  { 600: 'var(--amber-600)',  500: 'var(--amber-500)',  100: 'var(--amber-100)' },
        red:    { 600: 'var(--red-600)',    500: 'var(--red-500)',    100: 'var(--red-100)' },
      },
      fontFamily: {
        display: ['Tektur',         'system-ui', 'sans-serif'],
        sans:    ['Onest',          'system-ui', 'sans-serif'],
        mono:    ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      borderRadius: {
        xs:   'var(--radius-xs)',
        sm:   'var(--radius-sm)',
        md:   'var(--radius-md)',
        lg:   'var(--radius-lg)',
        xl:   'var(--radius-xl)',
        pill: 'var(--radius-pill)',
      },
      boxShadow: {
        xs:     'var(--shadow-xs)',
        sm:     'var(--shadow-sm)',
        md:     'var(--shadow-md)',
        lg:     'var(--shadow-lg)',
        xl:     'var(--shadow-xl)',
        accent: 'var(--shadow-accent)',
      },
    },
  },
  plugins: [],
};
