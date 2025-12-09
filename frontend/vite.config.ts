import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vitejs.dev/config/
export default defineConfig({

    plugins: [react()],
    base: '/Ac_duct_project/',
    resolve: {
        alias: {
            '@': path.resolve(__dirname, './src'),
        },
        preserveSymlinks: true,
    },
    server: {
        port: 3000,
        fs: {
            allow: ['..'],
        },
        proxy: {
            '/api': {
                target: 'http://localhost:5001',
                changeOrigin: true,
            },
        },
    },
})
