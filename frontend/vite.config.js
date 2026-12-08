// config do vite (eh ele q roda o react)
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173 // porta q combinei c/ a Samara
  }
})
