import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'node:path'
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  build: {
    rolldownOptions: {
      input: {
        index: resolve('index.html'),
        demo: resolve('demo.html'),
        evolucion: resolve('evolucion.html'),
      },
    },
  },
})
