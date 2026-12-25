
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  base: '/ruain_french_v1/',

  plugins: [
    react(),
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
