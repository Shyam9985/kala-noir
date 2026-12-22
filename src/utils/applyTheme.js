// Utility to apply theme colors to Tailwind config
// This generates the tailwind.config.js values based on active theme

import { themes, activeTheme } from '../config/themes.js'

export const getThemeForTailwind = () => {
  const theme = themes[activeTheme]
  const c = theme.colors
  
  return {
    // Base Colors
    black: c.black,
    dark: c.dark,
    darker: c.darker,
    light: c.light,
    muted: c.muted,
    
    // Primary/Accent Color
    gold: c.primary, // Backward compatibility
    primary: c.primary,
    'primary-light': c.primaryLight,
    'primary-dark': c.primaryDark,
    'primary-hover': c.primaryHover,
    
    // Gradient Colors
    'gradient-start': c.gradientStart,
    'gradient-end': c.gradientEnd,
    
    // Border Colors
    'border-default': c.borderDefault,
    'border-hover': c.borderHover,
    'border-focus': c.borderFocus,
  }
}

export const getThemeShadows = () => {
  const theme = themes[activeTheme]
  const c = theme.colors
  
  return {
    'primary': `0 10px 25px -5px ${c.shadowPrimary}, 0 8px 10px -6px ${c.shadowPrimary}`,
    'primary-hover': `0 15px 35px -5px ${c.shadowHover}, 0 10px 15px -6px ${c.shadowHover}`,
    'glow': `0 0 20px ${c.glowPrimary}`,
  }
}
