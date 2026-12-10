import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Built for the site root (www.trimurtifoodproducts.com).
// For a GitHub Pages preview use: npm run deploy:gh  (builds with base /tfp-websites/)
export default defineConfig({
  plugins: [react()],
  base: process.env.BASE || '/',
})
