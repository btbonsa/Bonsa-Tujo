/* eslint-disable @typescript-eslint/no-require-imports */
const { fontFamily } = require("tailwindcss/defaultTheme");

/** @type {import('tailwindcss').Config} */
module.exports = {
  // Follow the data-theme attribute set by the theme toggle, so `dark:` works
  darkMode: ["selector", '[data-theme="dark"]'],
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", ...fontFamily.sans],
        serif: ["var(--font-display)", ...fontFamily.sans],
        display: ["var(--font-display)", ...fontFamily.sans],
      },

      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
        "in-out-smooth": "cubic-bezier(0.65, 0, 0.35, 1)",
      },

      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "blur-in": {
          "0%": {
            opacity: "0",
            filter: "blur(8px)",
            transform: "translateY(8px)",
          },
          "100%": { opacity: "1", filter: "blur(0)", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "200% 0" },
          "100%": { backgroundPosition: "-200% 0" },
        },
      },

      animation: {
        "fade-up": "fade-up 0.7s var(--ease-out-expo) both",
        "fade-in": "fade-in 0.6s ease-out both",
        "blur-in": "blur-in 0.8s var(--ease-out-expo) both",
        float: "float 6s ease-in-out infinite",
        marquee: "marquee 30s linear infinite",
        shimmer: "shimmer 3s linear infinite",
      },

      colors: {
        button: "var(--button)",
        background: {
          DEFAULT: "rgb(var(--background-rgb) / <alpha-value>)",
          50: "rgb(var(--surface-muted-rgb) / <alpha-value>)",
          100: "rgb(var(--foreground-rgb) / 0.1)",
          200: "rgb(var(--foreground-rgb) / 0.2)",
          300: "rgb(var(--surface-raised-rgb) / <alpha-value>)",
          400: "rgb(var(--surface-raised-rgb) / <alpha-value>)",
          500: "rgb(var(--surface-muted-rgb) / <alpha-value>)",
          600: "rgb(var(--surface-rgb) / <alpha-value>)",
          700: "rgb(var(--surface-raised-rgb) / <alpha-value>)",
          800: "rgb(var(--surface-raised-rgb) / <alpha-value>)",
          900: "rgb(var(--surface-raised-rgb) / <alpha-value>)",
        },
        foreground: {
          DEFAULT: "rgb(var(--foreground-rgb) / <alpha-value>)",
          50: "rgb(var(--foreground-rgb) / 0.05)",
          100: "rgb(var(--foreground-rgb) / 0.1)",
          200: "rgb(var(--foreground-rgb) / 0.2)",
          300: "rgb(var(--foreground-rgb) / 0.82)",
          400: "rgb(var(--foreground-muted-rgb) / <alpha-value>)",
          500: "rgb(var(--foreground-subtle-rgb) / <alpha-value>)",
          600: "rgb(var(--foreground-muted-rgb) / <alpha-value>)",
          700: "rgb(var(--foreground-rgb) / 0.7)",
          800: "rgb(var(--foreground-rgb) / 0.8)",
          900: "rgb(var(--foreground-rgb) / 0.9)",
        },
        accent: {
          DEFAULT: "rgb(var(--accent-rgb) / <alpha-value>)",
          50: "rgb(var(--accent-rgb) / 0.05)",
          100: "rgb(var(--accent-rgb) / 0.10)",
          200: "rgb(var(--accent-rgb) / 0.20)",
          300: "rgb(var(--accent-rgb) / 0.30)",
          400: "rgb(var(--accent-rgb) / 0.40)",
          500: "rgb(var(--accent-rgb) / 0.50)",
          600: "rgb(var(--accent-rgb) / 0.60)",
          700: "rgb(var(--accent-rgb) / 0.70)",
          800: "rgb(var(--accent-rgb) / 0.80)",
          900: "rgb(var(--accent-rgb) / 0.90)",
        },
      },

      backgroundImage: {
        "accent-gradient": "var(--accent-gradient)",
        "button-gradient": "var(--button-gradient)",
      },
    },
  },
  plugins: [],
};