import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { readFileSync } from 'node:fs'
import { VitePWA, type ManifestOptions } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  server: { 
    port: 3001
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          'supabase-vendor': ['@supabase/supabase-js'],
        },
      },
    },
  },
  plugins: [
    tailwindcss(),
    react(),
	VitePWA({
      mode: process.platform === 'android' ? 'development' : 'production',
      registerType: 'autoUpdate',
      manifestFilename: 'manifest.json',
      includeAssets: ['icons/app-icon.svg', 'icons/apple-touch-icon.png'],
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg}'],
        skipWaiting: true,
        clientsClaim: true
      },
      devOptions: {
        enabled: true
      },
      manifest: JSON.parse(
        readFileSync(new URL('./public/manifest.json', import.meta.url), 'utf8')
      ) as Partial<ManifestOptions>
    })
  ],
})
