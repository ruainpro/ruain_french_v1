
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

export default defineConfig({
  base: '/ruain_french_v1/',

  // Three files instead of one: each stays under the 2 MiB offline-cache limit, and a content change does not reload the rest
  build: {
    rolldownOptions: {
      output: { codeSplitting: { groups: [{ name: 'vendor', test: /node_modules/ }, { name: 'content', test: /src[\\/]data[\\/]/ }] } },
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
      },

      manifest: {
        name: 'Mon cours de français',
        short_name: 'Français',
        description: 'French lessons A1 → NCLC 7 with audio, English and Nepali',
        theme_color: '#1f3fa8',
        background_color: '#eef2fb',
        display: 'standalone',
        start_url: '/ruain_french_v1/',
        scope: '/ruain_french_v1/',

        icons: [
          {
            src: '/ruain_french_v1/pwa-192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: '/ruain_french_v1/pwa-512.png',
            sizes: '512x512',
            type: 'image/png'
          },
          {
            src: '/ruain_french_v1/pwa-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable'
          }
        ],
      },
    }),
  ],
})
