import { readdirSync } from 'node:fs'
import path from 'path'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: { input: ['index.html', 'about/index.html', 'services/index.html', ...readdirSync('services', { withFileTypes: true }).filter(entry => entry.isDirectory()).map(entry => 'services/' + entry.name + '/index.html')] },
  },
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
})



