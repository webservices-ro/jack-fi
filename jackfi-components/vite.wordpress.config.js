import { resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  define: {
    'process.env.NODE_ENV': JSON.stringify('production'),
  },
  plugins: [react()],
  build: {
    lib: {
      entry: resolve(import.meta.dirname, 'src/wordpress.jsx'),
      formats: ['iife'],
      name: 'JackfiComponents',
    },
    outDir: resolve(import.meta.dirname, '../wordpress-plugin/jackfi-components/assets'),
    emptyOutDir: true,
    rollupOptions: {
      output: {
        assetFileNames: 'jackfi-components[extname]',
        entryFileNames: 'jackfi-components.js',
      },
    },
  },
})
