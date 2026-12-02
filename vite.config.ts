import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Название вашего репозитория на GitHub (для GitHub Pages)
const REPO_NAME = 'mini-app-tgtg'

export default defineConfig(({ mode }) => {
  // В production (npm run build) mode === 'production', в dev — 'development'
  const base = mode === 'production' ? `/${REPO_NAME}/` : '/'

  return {
    plugins: [react()],
    base,
    server: {
      port: 3000,
      host: true
    },
    build: {
      outDir: 'dist',
      assetsDir: 'assets'
    }
  }
})