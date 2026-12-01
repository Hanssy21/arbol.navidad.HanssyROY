import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  base: '/arbol.navidad.HanssyROY/',
  plugins: [react()],
  devtools: {
    apply: 'serve',
  },
})

