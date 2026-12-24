# Kalanoir – Tattoo Studio Website

> *Born in black, living in kalanoir.*

**Kalanoir** is a tattoo studio in Rajamahendravaram, Andhra Pradesh, where artistry meets intention. Its artists work in blackwork, fine line, realism, portrait, cover-up, color and texture, in a clean, hygienic studio. This is the studio's official website: browse the work, meet the artists and book an appointment.

**Tech stack:** React 18, Vite 5, Tailwind CSS 3, React Router 6. Hosted on Netlify.

---

## Getting Started

**Requirements:** Node.js 18+ and npm.

```bash
npm install       # install dependencies
npm run dev       # start dev server at http://localhost:5173
npm run build     # production build into dist/
npm run preview   # preview the production build locally
```

---

## Branches

| Branch        | Purpose                                                        |
| ------------- | -------------------------------------------------------------- |
| `development` | Default branch. All day-to-day work happens here.              |
| `main`        | Production. Netlify deploys the live site from this branch.    |

**Workflow:** work on `development` (or a feature branch off it), then merge `development` into `main` when it is ready to go live.

---

## Pages

| Route               | Page                                                            |
| ------------------- | --------------------------------------------------------------- |
| `/`                 | Home: hero, services, hygiene, works, artists, reviews, contact |
| `/about`            | About the studio                                                |
| `/tattoo-works`     | Full gallery with category filter and lightbox                  |
| `/book-appointment` | Book an appointment                                             |
| `/hygiene`          | Hygiene and safety practices                                    |
| `/privacy`          | Privacy policy                                                  |
| `/terms`            | Terms of service                                                |
| `*`                 | 404 page                                                        |

---

## Project Structure

```
kalanoir/
├── public/
│   └── assets/                 # Served as-is at /assets/...
│       ├── logo*.png, hero*.*  # Logos and hero images
│       └── images/
│           ├── artists/        # Artist photos
│           └── tattoos/        # Gallery images, one folder per category
├── src/
│   ├── components/
│   │   ├── cards/              # ArtistPortrait, GalleryCard, ServiceCard
│   │   ├── layout/             # Navbar, Footer
│   │   └── ui/                 # Button, Lightbox, Toast, SectionHeader, animations
│   ├── config/                 # Site content and theme (see below)
│   ├── hooks/                  # useScrollAnimation
│   ├── pages/                  # One component per route
│   ├── sections/               # Page sections and home-page previews
│   ├── styles/                 # animations.css
│   ├── App.jsx                 # Routes
│   ├── main.jsx                # Entry point
│   └── index.css               # Tailwind and global styles
├── index.html
├── netlify.toml                # Netlify build and SPA redirect
├── tailwind.config.js          # Reads colors from src/config/themes.js
└── vite.config.js
```

---

## Updating Content

Most content lives in `src/config/`, so you rarely need to touch components.

| What to change                                    | File                                        |
| ------------------------------------------------- | ------------------------------------------- |
| Studio name, phone, email, address, hours, social | `src/config/siteConfig.js`                  |
| Tattoo gallery and categories                     | `src/config/tattoos.json`                   |
| Services (text and photo)                         | `src/config/services.js`                    |
| Customer reviews                                  | `src/config/reviews.json`                   |
| Navigation links                                  | `src/config/navConfig.js`                   |
| Artists                                           | `src/sections/ArtistsSection.jsx`           |
| Color theme                                       | `src/config/themes.js` (`activeTheme`)      |

### Add a tattoo to the gallery

1. Put the image in `public/assets/images/tattoos/<category>/`, e.g. `black-work/black-work-8.jpeg`.
2. Add an entry to that category in `src/config/tattoos.json`:

   ```json
   {
     "id": "bw-008",
     "name": "Tattoo Name",
     "artist": "Abhi",
     "image": "/assets/images/tattoos/black-work/black-work-8.jpeg"
   }
   ```

Image paths start with `/assets/...` because files in `public/` are served from the site root. Compress images before adding them; square images (min 800×800) look best.

### Change the theme

Open `src/config/themes.js` and set the last line to one of `dark`, `classicProfessional`, `classicGold` or `vibrantRed`:

```js
export const activeTheme = 'classicGold'
```

Restart `npm run dev` afterwards. More detail is in [`src/config/README.md`](src/config/README.md).

---

## Deployment

Netlify builds the site using `netlify.toml`:

- **Build command:** `npm run build`
- **Publish directory:** `dist`
- **Production branch:** `main` (set in Netlify under *Site configuration → Build & deploy → Branches*)

`netlify.toml` also has a redirect that serves `index.html` for every route, so reloading pages like `/about` works.

---

© 2025 Kalanoir. All rights reserved.
