import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
// Для GitHub Pages: замените 'mini-app' на название вашего репозитория
var REPO_NAME = 'https://github.com/tiiim/mini-app-tgtg';
export default defineConfig({
    plugins: [react()],
    base: '/', // Для разработки всегда '/'
    server: {
        port: 3000,
        host: true
    },
    build: {
        outDir: 'dist',
        assetsDir: 'assets'
    }
});
