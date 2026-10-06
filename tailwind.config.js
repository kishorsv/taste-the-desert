/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0B0809',
        brown: '#18100E',
        sand: '#C6A982',
        cream: '#F4F0E8',
        magenta: {
          DEFAULT: '#D81E5B',
          deep: '#7E1B3A',
          glow: '#FF3D77',
        },
        lime: {
          DEFAULT: '#9DB85A',
          deep: '#5F6F3A',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Instrument Serif"', 'ui-serif', 'Georgia', 'serif'],
      },
      // Tailwind ships opacity steps in multiples of 5 only, so a modifier such as
      // `bg-cream/12` silently generates nothing. This adds the full 0–100 scale so
      // any percentage is a valid modifier (JIT only emits the ones actually used).
      opacity: Object.fromEntries(
        Array.from({ length: 101 }, (_, i) => [String(i), String(i / 100)]),
      ),
      letterSpacing: {
        label: '0.28em',
        editorial: '0.16em',
      },
      transitionTimingFunction: {
        cinematic: 'cubic-bezier(0.16, 0.84, 0.28, 1)',
      },
    },
  },
  plugins: [],
}
