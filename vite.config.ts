
import { createReadStream, existsSync } from 'node:fs'
import { defineConfig, type Connect, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

// Your own PDF book, only on this computer: `books.local/` is ignored by Git and is never part of the build.
const BOOK = 'books.local/guide.pdf'
const serveBook: Connect.NextHandleFunction = (req, res, next) => {
  if (req.url?.split('?')[0] !== '/ruain_french_v1/my-book.pdf' || !existsSync(BOOK)) return next()
  res.setHeader('Content-Type', 'application/pdf')
  createReadStream(BOOK).pipe(res)
}
const localBook: Plugin = {
  name: 'local-book',
  configureServer: (s) => void s.middlewares.use(serveBook),
  configurePreviewServer: (s) => void s.middlewares.use(serveBook),
}

// `--mode paid` builds the subscription site (see paid/SETUP.md): it lives at the root of its own domain
export default defineConfig(({ mode }) => {
 const paid = mode === 'paid'
 const base = paid ? '/' : '/ruain_french_v1/'
 return {
  base,

  // Three files instead of one: each stays under the 2 MiB offline-cache limit, and a content change does not reload the rest
  build: {
    outDir: paid ? 'dist-paid' : 'dist',
    rolldownOptions: {
      output: { codeSplitting: { groups: [{ name: 'vendor', test: /node_modules/ }, { name: 'words', test: /src[\\/]data[\\/]((combo|syllable)Words|vocabExamples|wordPatterns)/ }, { name: 'content', test: /src[\\/]data[\\/]/ }] } },
    },
  },
  plugins: [
    react(),
    localBook,
    tailwindcss(),

    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'apple-touch-icon.png'],
      workbox: {
        cleanupOutdatedCaches: true,
        // A poster opened in its own tab is a file, not a page of the app
        // Fonts and posters are kept after the first time they are seen, for reading without internet
        runtimeCaching: [
          { urlPattern: /^https:\/\/fonts\.(googleapis|gstatic)\.com\//, handler: 'CacheFirst', options: { cacheName: 'fonts', cacheableResponse: { statuses: [0, 200] }, expiration: { maxEntries: 60, maxAgeSeconds: 31536000 } } },
          { urlPattern: /\/posters\/.*\.(webp|png)$/, handler: 'StaleWhileRevalidate', options: { cacheName: 'posters', expiration: { maxEntries: 60 } } },
        ],
        navigateFallbackDenylist: [/\/posters\//, ...(paid ? [/^\/(welcome|terms|api)/] : [])],
      },

      manifest: {
        name: 'Mon cours de français',
        short_name: 'Français',
        description: 'French lessons A1 → NCLC 7 with audio, English and Nepali',
        theme_color: '#1f2533',
        background_color: '#eef2fb',
        display: 'standalone',
        start_url: base,
        scope: base,

        icons: [
          {
            src: `${base}pwa-192.png`,
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: `${base}pwa-512.png`,
            sizes: '512x512',
            type: 'image/png'
          },
          {
            src: `${base}pwa-512.png`,
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable'
          }
        ],
      },
    }),
  ],
}
})
