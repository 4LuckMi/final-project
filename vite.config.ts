import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
<<<<<<< HEAD
  plugins: [react()],})
=======
  plugins: [react()],
  server: {
    proxy: {
      '/api/v1': {
        target: 'https://api.eventtune.online',
        changeOrigin: true,
        secure: false,
      }
    }
  },
})
>>>>>>> 37137d0042c6d6e3d35fbb295d069512bb28e0de
