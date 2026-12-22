import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  // Public site address used in SEO / social share tags in index.html.
  // SITE_URL can be set by hand (e.g. in .env or Netlify); otherwise Netlify's
  // built-in URL variable (the site's main address) is used during deploys.
  const siteUrl = (env.SITE_URL || env.URL || '').replace(/\/+$/, '')

  return {
    plugins: [
      react(),
      {
        name: 'inject-site-url',
        // 'pre' so the placeholder is replaced before Vite processes the HTML
        transformIndexHtml: {
          order: 'pre',
          handler: (html) => html.replaceAll('%SITE_URL%', siteUrl),
        },
      },
    ],
    build: {
      // three.js is ~680 kB but is lazy-loaded only for the 3D scenes
      chunkSizeWarningLimit: 800,
    },
  }
})
