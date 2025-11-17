/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: {
          DEFAULT: '#fcfcfc',
          contrast: '#ffffff',
        },
        foreground: {
          DEFAULT: '#020912',
        },
        button: {
          DEFAULT: '#020912',
          text: '#fcfcfc',
        },
        secondary: {
          button: '#fcfcfc',
          'button-text': '#020912',
        },
        scheme1: {
          background: '#fcfcfc',
          text: '#020912',
          button: '#020912',
          'button-label': '#fcfcfc',
        },
        scheme2: {
          background: '#e4f6ff',
          text: '#020912',
        },
        scheme3: {
          background: '#DBE9E0',
          text: '#020912',
        },
        scheme4: {
          background: '#020912',
          text: '#fcfcfc',
          button: '#fcfcfc',
          'button-label': '#020912',
        },
        scheme5: {
          background: '#FFDFB8',
          text: '#020912',
        },
      },
      fontFamily: {
        body: ['var(--font-body)', 'system-ui', 'sans-serif'],
        heading: ['var(--font-heading)', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        'page-width': '1400px',
      },
    },
  },
  plugins: [],
}

