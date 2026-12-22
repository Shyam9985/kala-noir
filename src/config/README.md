# Site Configuration

This directory contains centralized configuration files for the Kalanoir website.

## Quick Theme Switch

**To change the website theme:**

1. Open `themes.js`
2. Change the last line: `export const activeTheme = 'yourThemeName'`
3. Restart dev server: `npm run dev`

Available themes:
- `'dark'` - Dark Mode (black bg, white accents)
- `'classicProfessional'` - Classic Professional (black, champagne gold) **← Timeless & professional**
- `'classicGold'` - Gold accents on black
- `'vibrantRed'` - Red accents on dark

---

## Files

### `themes.js` - **MAIN THEME FILE**
Contains all theme presets and the `activeTheme` selector. This is the ONLY file you need to edit to change themes!

### `reviews.json`
Google Reviews data - stores customer reviews from Google Business in JSON format.

### `siteConfig.js`
Main configuration file containing all business information, contact details, and site-wide settings.

### `tattoos.json`
Tattoo gallery data and categories.

### `colors.js`
Re-exports colors from the active theme (for backward compatibility).

### `theme.js`
Provides structured theme object for components (auto-updates with active theme).

### `themeConfig.css`
Legacy file - no longer used. Themes are now loaded directly via JavaScript.

## Quick Reference: siteConfig.js

### Business Information
```javascript
import siteConfig from './config/siteConfig'

const { business } = siteConfig
// business.name - Studio name
// business.tagline - Tagline
// business.description - Description
// business.founded - Founding year
```

### Contact Information
```javascript
const { contact } = siteConfig

// Phone
contact.phone.display  // '+91 95530 26999'
contact.phone.link     // 'tel:+919553026999'
contact.phone.raw      // '919553026999' (for API integrations)

// Email
contact.email.display  // 'kalanoirtattoo@gmail.com'
contact.email.link     // 'mailto:kalanoirtattoo@gmail.com'

// Address
contact.address.street   // 'Near Chiranjeevi Bus stand...'
contact.address.city     // 'Rajamahendravaram'
contact.address.state    // 'Andhra Pradesh'
contact.address.pincode  // '533015'
contact.address.full     // Complete address string

// Working Hours
contact.workingHours.weekdays.display  // 'Mon - Sat: 10 AM - 9 PM'
contact.workingHours.weekend.display   // 'Sunday: 10 AM - 6 PM'
```

### Social Media
```javascript
const { social } = siteConfig

// WhatsApp
social.whatsapp.url     // Full WhatsApp URL with message
social.whatsapp.handle  // '@kalanoirtattoo'
social.whatsapp.label   // 'WhatsApp'

// Similar structure for:
// social.instagram
// social.facebook
// social.twitter (if added)
```

### Google Maps
```javascript
const { maps } = siteConfig

maps.embedUrl    // For iframe embeds
maps.directUrl   // For direct links
maps.coordinates // { lat, lng }
```

### Other
```javascript
siteConfig.artists       // Array of artist names for forms
siteConfig.seo          // SEO metadata
siteConfig.legal        // Legal page data (last updated date)
```

## Usage Examples

### Footer Component
```javascript
import siteConfig from '../config/siteConfig'

const Footer = () => {
  const { business, contact, social } = siteConfig
  
  return (
    <footer>
      <h2>{business.name}</h2>
      <p>{business.tagline}</p>
      <a href={contact.phone.link}>{contact.phone.display}</a>
      <a href={social.whatsapp.url}>WhatsApp</a>
    </footer>
  )
}
```

### Contact Form
```javascript
import siteConfig from '../config/siteConfig'

const ContactForm = () => {
  const { contact, artists } = siteConfig
  
  return (
    <form>
      <input placeholder={contact.phone.display} />
      <select>
        {artists.map(artist => (
          <option key={artist}>{artist}</option>
        ))}
      </select>
    </form>
  )
}
```

### Google Maps Integration
```javascript
import siteConfig from '../config/siteConfig'

const MapEmbed = () => {
  const { maps } = siteConfig
  
  return (
    <>
      <iframe src={maps.embedUrl} />
      <a href={maps.directUrl}>View on Google Maps</a>
    </>
  )
}
```

## Updating Information

1. Open `siteConfig.js`
2. Modify the relevant section
3. Save the file
4. Changes reflect across all components using the config

## Best Practices

1. **Always use the config** - Don't hardcode contact information
2. **Use appropriate properties**:
   - `.link` for `href` attributes
   - `.display` for visible text
   - `.raw` for API integrations
3. **Check for existence** - Use conditional rendering for optional social media:
   ```javascript
   {social.twitter && (
     <a href={social.twitter.url}>Twitter</a>
   )}
   ```
4. **Destructure at component level** - Import once, destructure what you need
5. **Keep it DRY** - If you find yourself repeating data, add it to the config

## Adding New Fields

### Adding a New Social Platform
```javascript
// In siteConfig.js
social: {
  // ... existing platforms
  youtube: {
    url: 'https://youtube.com/@kalanoirtattoo',
    handle: '@kalanoirtattoo',
    label: 'YouTube'
  }
}
```

Then add the icon in Footer.jsx or wherever needed.

### Adding Business Hours for Holidays
```javascript
workingHours: {
  // ... existing
  holidays: {
    days: 'National Holidays',
    hours: 'Closed',
    display: 'Closed on National Holidays'
  }
}
```

### Adding Multiple Locations
```javascript
locations: [
  {
    name: 'Main Studio',
    address: { /* ... */ },
    phone: { /* ... */ }
  },
  {
    name: 'Branch Studio',
    address: { /* ... */ },
    phone: { /* ... */ }
  }
]
```

## File Structure
```
src/config/
├── README.md           ← This file
├── siteConfig.js       ← Main site configuration
├── reviews.json        ← Google Reviews data (NEW!)
├── tattoos.json        ← Gallery data
├── colors.js           ← Theme colors
├── themes.js           ← Theme presets
└── themeConfig.css     ← CSS variables
```

## Need Help?

See the root-level documentation files:
- `UPDATE_CONFIG_GUIDE.md` - Complete migration guide
- `CENTRALIZED_CONFIG_SUMMARY.md` - Implementation status and progress
- `HOW_TO_UPDATE_REVIEWS.md` - Guide for updating Google reviews

---

**Tip**: This centralized approach makes it easy to:
- Update contact information site-wide
- Add new social media platforms
- Maintain consistency across pages
- Prepare for CMS integration
- Support multiple languages in the future
