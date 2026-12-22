# Kalanoir - Premium Tattoo Studio Website

A premium, dark, minimal, and artistic website for Kalanoir tattoo studio built with React and Tailwind CSS.

## 🚀 Features

- **Mobile-First Design**: Fully responsive, optimized for mobile devices
- **Centralized Styling**: All colors, fonts, and spacing defined in `tailwind.config.js`
- **JSON-Driven Gallery**: Tattoo portfolio managed via `src/config/tattoos.json`
- **Modern UI/UX**: Dark theme with gold accents, smooth transitions
- **React Router**: Multi-page navigation with active state highlighting

## 📁 Project Structure

```
src/
 ├── assets/
 │    ├── images/
 │    │    ├── tattoos/     # Tattoo portfolio images
 │    │    ├── artists/     # Artist photos
 │    │    ├── studio/      # Studio images
 │
 ├── config/
 │    ├── tattoos.json      # Tattoo gallery configuration
 │
 ├── components/
 │    ├── layout/
 │    │    ├── Navbar.jsx
 │    │    ├── Footer.jsx
 │    ├── ui/
 │    │    ├── Button.jsx
 │    │    ├── SectionHeader.jsx
 │    ├── cards/
 │    │    ├── TattooCard.jsx
 │    │    ├── ServiceCard.jsx
 │    │    ├── ArtistCard.jsx
 │
 ├── pages/
 │    ├── Home.jsx
 │    ├── About.jsx
 │    ├── TattooWorks.jsx
 │    ├── Artists.jsx
 │    ├── Services.jsx
 │    ├── GetInTouch.jsx
 │
 ├── App.jsx
 ├── main.jsx
 └── index.css
```

## 🎨 Design System

### Colors
- `black`: #0B0B0B
- `dark`: #111111
- `darker`: #1A1A1A
- `light`: #F2F2EE
- `muted`: #888888
- `gold`: #C2A14D (accent)

### Fonts
- **Headings**: Cinzel (serif)
- **Body**: Montserrat (sans-serif)

## 🛠️ Installation

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

## 📝 Adding Tattoos

Edit `src/config/tattoos.json` to add new tattoos:

```json
{
  "categories": [
    {
      "id": "blackwork",
      "title": "Blackwork",
      "tattoos": [
        {
          "id": "bw-001",
          "name": "Tattoo Name",
          "artist": "Artist Name",
          "image": "/assets/images/tattoos/your-image.jpg"
        }
      ]
    }
  ]
}
```

Place your images in `src/assets/images/tattoos/` directory.

## 🎯 Pages

- **Home**: Hero section with previews of all sections
- **About**: Studio story, philosophy, and statistics
- **Tattoo Works**: Filterable gallery with lightbox
- **Artists**: Artist profiles with photos and specializations
- **Services**: Services, process, and pricing information
- **Get In Touch**: Contact form, studio info, and map

## 📱 Mobile-First

All components are designed mobile-first with responsive breakpoints:
- Mobile: Default (no prefix)
- Tablet: `sm:` (640px+)
- Desktop: `md:` (768px+), `lg:` (1024px+), `xl:` (1280px+)

## 🔧 Customization

All styling is centralized in `tailwind.config.js`. Update colors, fonts, spacing, and border radius there to change the entire site's appearance.

## 📄 License

© 2025 Kalanoir. All rights reserved.
