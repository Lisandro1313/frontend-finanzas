import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // strictPort: las API solo aceptan pedidos desde el puerto 3000
  server: { port: 3000, strictPort: true },
  preview: { port: 3000, strictPort: true }
})
