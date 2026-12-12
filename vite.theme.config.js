import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      'jackfi-components': resolve('jackfi-components/src/index.js'),
    },
  },
  build: {
    manifest: true,
    outDir: resolve('sommerce_legacy/react-menu/dist'),
    emptyOutDir: true,
    rollupOptions: {
      input: 'theme-src/menu/main.jsx',
      output: {
        entryFileNames: 'assets/menu-[hash].js',
        chunkFileNames: 'assets/[name]-[hash].js',
        assetFileNames: 'assets/menu-[hash][extname]',
      },
    },
  },
})
