import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [react()],
    resolve: {
        alias: {
            '@': path.resolve(__dirname, './src'),
        },
    },
    build: {
        sourcemap: false,
        rollupOptions: {
            output: {
                manualChunks: {
                    gsap: ['gsap'],
                    'framer-motion': ['framer-motion'],
                },
            },
        },
    },
    server: {
        port: 3000,
        host: true,
    },
});
