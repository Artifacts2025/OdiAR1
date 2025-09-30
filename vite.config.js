import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(() => {
  // Allow overriding the base path for GitHub Pages deployments
  const base = process.env.BASE_PATH || '/'

  return {
    plugins: [react()],
    base,
  }
})
