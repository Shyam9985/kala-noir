// Tailwind CSS Configuration
// Theme colors are automatically loaded from src/config/themes.js
// To change themes: Just change activeTheme in src/config/themes.js and restart server

import { colors } from './src/config/themes.js'

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Base Colors - Auto-loaded from themes.js
        black: colors.black,
        dark: colors.dark,
        darker: colors.darker,
        light: colors.light,
        muted: colors.muted,
        
        // Primary/Accent Colors - Auto-loaded from themes.js
        gold: colors.primary,
        primary: colors.primary,
        'primary-light': colors.primaryLight,
        'primary-dark': colors.primaryDark,
        'primary-hover': colors.primaryHover,
        
        // Gradient Colors
        'gradient-start': colors.gradientStart,
        'gradient-end': colors.gradientEnd,
        
        // Border Colors
        'border-default': colors.borderDefault,
        'border-hover': colors.borderHover,
        'border-focus': colors.borderFocus,
      },
      fontFamily: {
        heading: ['Cinzel', 'serif'],
        body: ['Montserrat', 'sans-serif'],
      },
      spacing: {
        'section': '4rem',
        'section-lg': '6rem',
      },
      borderRadius: {
        'card': '0.5rem',
        'button': '0.375rem',
      },
      boxShadow: {
        'primary': `0 10px 25px -5px ${colors.shadowPrimary}, 0 8px 10px -6px ${colors.shadowPrimary}`,
        'primary-hover': `0 15px 35px -5px ${colors.shadowHover}, 0 10px 15px -6px ${colors.shadowHover}`,
        'glow': `0 0 20px ${colors.glowPrimary}`,
      },
    },
  },
  plugins: [],
}
