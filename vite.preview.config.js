import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

// One-file preview that opens straight from disk (double-click preview.html).
// Images load from the current website. Build with: npm run build:preview
export default defineConfig({
  plugins: [react(), viteSingleFile()],
  base: './',
  define: {
    'import.meta.env.VITE_PREVIEW': JSON.stringify('1'),
    'import.meta.env.VITE_IMG_BASE': JSON.stringify('https://trimurtifoodproducts.com/img/'),
    'import.meta.env.VITE_LOCAL_IMG_BASE': JSON.stringify('../public/img/'),
  },
  build: { outDir: 'preview-dist', emptyOutDir: true },
})
