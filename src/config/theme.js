// Theme Configuration
// This file provides the complete theme object for use in components
// To change themes, edit src/config/themes.js and change activeTheme

import { colors, activeTheme, themes } from './themes.js'

export const theme = {
  name: themes[activeTheme].name,
  colors: {
    // Base Colors
    black: colors.black,
    dark: colors.dark,
    darker: colors.darker,
    light: colors.light,
    muted: colors.muted,
    
    // Primary/Accent Color
    primary: colors.primary,
    primaryLight: colors.primaryLight,
    primaryDark: colors.primaryDark,
    primaryHover: colors.primaryHover,
    
    // Gradient
    gradientStart: colors.gradientStart,
    gradientEnd: colors.gradientEnd,
    
    // Borders
    border: {
      default: colors.borderDefault,
      hover: colors.borderHover,
      focus: colors.borderFocus,
    },
    
    // Buttons
    button: {
      primary: {
        bg: colors.buttonPrimary,
        text: colors.buttonPrimaryText,
        hover: colors.buttonPrimaryHover,
      },
      secondary: {
        bg: colors.buttonSecondary,
        border: colors.buttonSecondaryBorder,
        text: colors.buttonSecondaryText,
        hover: colors.buttonSecondaryHover,
        hoverText: colors.buttonSecondaryHoverText,
      },
    },
    
    // Text
    text: {
      primary: colors.textPrimary,
      secondary: colors.textSecondary,
      accent: colors.textAccent,
      heading: colors.textHeading,
    },
    
    // Backgrounds
    background: {
      primary: colors.bgPrimary,
      secondary: colors.bgSecondary,
      tertiary: colors.bgTertiary,
      overlay: colors.bgOverlay,
    },
    
    // Shadows & Glows
    shadow: {
      primary: colors.shadowPrimary,
      hover: colors.shadowHover,
    },
    glow: {
      primary: colors.glowPrimary,
    },
  },
  
  // Typography
  fonts: {
    heading: ['Cinzel', 'serif'],
    body: ['Montserrat', 'sans-serif'],
  },
  
  // Spacing
  spacing: {
    section: '4rem',
    sectionLg: '6rem',
  },
  
  // Border Radius
  borderRadius: {
    card: '0.5rem',
    button: '0.375rem',
  },
}

export default theme
