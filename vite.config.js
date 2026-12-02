import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
// Название вашего репозитория на GitHub (для GitHub Pages)
var REPO_NAME = 'mini-app-tgtg';
export default defineConfig(function (_a) {
    var mode = _a.mode;
    // В production (npm run build) mode === 'production', в dev — 'development'
    var base = mode === 'production' ? "/".concat(REPO_NAME, "/") : '/';
    return {
        plugins: [react()],
        base: base,
        server: {
            port: 3000,
            host: true
        },
        build: {
            outDir: 'dist',
            assetsDir: 'assets'
        }
    };
});
