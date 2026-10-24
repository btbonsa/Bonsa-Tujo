/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        button: 'var(--button)',
        background: {
          DEFAULT: 'rgb(var(--background-rgb) / <alpha-value>)',
          50: 'rgb(var(--surface-muted-rgb) / <alpha-value>)',
          100: 'rgb(var(--foreground-rgb) / 0.1)',
          200: 'rgb(var(--foreground-rgb) / 0.2)',
          300: 'rgb(var(--surface-raised-rgb) / <alpha-value>)',
          400: 'rgb(var(--surface-raised-rgb) / <alpha-value>)',
          500: 'rgb(var(--surface-muted-rgb) / <alpha-value>)',
          600: 'rgb(var(--surface-rgb) / <alpha-value>)',
          700: 'rgb(var(--surface-raised-rgb) / <alpha-value>)',
          800: 'rgb(var(--surface-raised-rgb) / <alpha-value>)',
          900: 'rgb(var(--surface-raised-rgb) / <alpha-value>)',
        },
        foreground: {
          DEFAULT: 'rgb(var(--foreground-rgb) / <alpha-value>)',
          50: 'rgb(var(--foreground-rgb) / 0.05)',
          100: 'rgb(var(--foreground-rgb) / 0.1)',
          200: 'rgb(var(--foreground-rgb) / 0.2)',
          300: 'rgb(var(--foreground-rgb) / 0.82)',
          400: 'rgb(var(--foreground-muted-rgb) / <alpha-value>)',
          500: 'rgb(var(--foreground-subtle-rgb) / <alpha-value>)',
          600: 'rgb(var(--foreground-muted-rgb) / <alpha-value>)',
          700: 'rgb(var(--foreground-rgb) / 0.7)',
          800: 'rgb(var(--foreground-rgb) / 0.8)',
          900: 'rgb(var(--foreground-rgb) / 0.9)',
        },
        accent: {
          DEFAULT: 'rgb(var(--accent-rgb) / <alpha-value>)',
          50: 'rgb(var(--accent-rgb) / 0.05)',
          100: 'rgb(var(--accent-rgb) / 0.10)',
          200: 'rgb(var(--accent-rgb) / 0.20)',
          300: 'rgb(var(--accent-rgb) / 0.30)',
          400: 'rgb(var(--accent-rgb) / 0.40)',
          500: 'rgb(var(--accent-rgb) / 0.50)',
          600: 'rgb(var(--accent-rgb) / 0.60)',
          700: 'rgb(var(--accent-rgb) / 0.70)',
          800: 'rgb(var(--accent-rgb) / 0.80)',
          900: 'rgb(var(--accent-rgb) / 0.90)',
        },
      },
    },
  },
  plugins: [],
}
