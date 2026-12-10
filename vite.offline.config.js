import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

// One-file preview that opens with a double-click from inside the deploy folder
// (uses #/ page addresses and the folder's own img/ images). Not for the live server.
export default defineConfig({
  plugins: [react(), viteSingleFile()],
  base: './',
  publicDir: false,
  define: {
    'import.meta.env.VITE_PREVIEW': JSON.stringify('1'),
    'import.meta.env.VITE_OFFLINE_IMG_BASE': JSON.stringify('./img/'),
  },
  build: { outDir: 'offline-dist', emptyOutDir: true },
})
