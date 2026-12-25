
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from '@unplugin-pwa/vite'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',

      manifest: {
        name: 'ENSIAS Olympiades',
        short_name: 'Olympiades',
        description: 'Application mobile officielle des Olympiades ENSIAS.',
        theme_color: '#A60308',
        background_color: '#f5f7fb',
        display: 'standalone',
        start_url: '/',
        lang: 'fr',
        icons: [
          {
            src: '/pwa-icon-192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any',
          },
          {
            src: '/pwa-icon-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any',
          },
        ],
      },

      devOptions: {
        enabled: true,
      },
    }),
  ],

  
})
