/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#B87333', // Bronze / Copper
          hover: '#9a6029',
          50: '#faf6f2',
          100: '#f2e8de',
          200: '#e5d1bc',
          300: '#d4b393',
          400: '#c4956a',
          500: '#B87333',
          600: '#9a6029',
          700: '#7d4e21',
          800: '#603d1a',
          900: '#432b12',
        },
        accent: {
          amber: '#B87333', // Primary bronze
          purple: '#a855f7', // Vibrant Purple
          pink: '#ec4899', // Vibrant Pink
          blue: '#3b82f6', // Vibrant Blue
        },
        snow: '#f9fafb', // Bright Snow
      },
    },
  },
  plugins: [],
  // RTL Support
  corePlugins: {
    preflight: true,
  },
}
