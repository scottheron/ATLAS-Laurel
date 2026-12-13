/* global process */
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages project sites are served from /CRC/ (set BASE_PATH=/CRC/); local builds use '/'.
  base: process.env.BASE_PATH || '/',
  plugins: [react()],
  preview: { port: 8812 },
})
