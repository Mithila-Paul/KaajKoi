import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// base './' keeps asset paths relative, so the same build works on Vercel,
// Netlify or a GitHub Pages sub-path. Routing is hash-based (#/crew), so no
// SPA rewrite is required on any static host.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
