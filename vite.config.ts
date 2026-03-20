import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/pdfviewer-excalidraw/',
  optimizeDeps: {
    esbuildOptions: { target: 'es2022' }
  },
  build: {
    outDir: 'dist',
    target: 'es2022'
  },
  server: {
    proxy: {
      '/pdf': 'http://localhost:4567'
    }
  }
})
