/**
 * Navigation Configuration
 * Section IDs must match page section IDs for scroll highlighting
 */

// Section order on Home page (top to bottom) - used for scroll-based nav highlighting
export const HOME_SECTIONS_ORDER = [
  'home',
  'services',
  'hygiene',
  'tattoo-works',
  'artists',
  'reviews',
  'get-in-touch',
  'about',
]

export const navLinks = [
  { id: 'home', label: 'Home', path: '/', hashPath: '/#home', isHash: true },
  { id: 'services', label: 'Services', path: '/#services', hashPath: '/#services', isHash: true },
  { id: 'hygiene', label: 'Hygiene', path: '/hygiene', hashPath: '/#hygiene', isHash: false, hasSectionOnHome: true },
  { id: 'tattoo-works', label: 'Tattoo Works', path: '/tattoo-works', hashPath: '/#tattoo-works', isHash: false, hasSectionOnHome: true },
  { id: 'artists', label: 'Artists', path: '/#artists', hashPath: '/#artists', isHash: true },
  { id: 'get-in-touch', label: 'Get In Touch', path: '/#get-in-touch', hashPath: '/#get-in-touch', isHash: true },
  { id: 'about', label: 'About', path: '/about', hashPath: '/#about', isHash: false, hasSectionOnHome: true },
]
