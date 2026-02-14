import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    // A configuração do "servidor"
    proxy: {
      // Redireciona todas as chamadas HTTP que começam com /api
      // para o seu backend Go.
      '/api': {
        target: 'http://localhost:8081', // O seu backend Go
        changeOrigin: true,
      },
      // Redireciona especificamente as chamadas WebSocket
      '/api/v1/labs': {
        target: 'ws://localhost:8081', // O WebSocket do Go
        ws: true,
      },
    },
  },
})