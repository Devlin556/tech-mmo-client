import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@src': path.resolve(__dirname, 'src'),
      '@ui': path.resolve(__dirname, 'src/ui'),
      '@phaser': path.resolve(__dirname, 'src/phaser'),
      '@domain': path.resolve(__dirname, 'src/domain'),
      '@net': path.resolve(__dirname, 'src/net'),
      '@proto': path.resolve(__dirname, 'src/proto'),
      '@state': path.resolve(__dirname, 'src/state'),
    },
  },
  server: {
    port: 5173,
    proxy: {
      '/ws': {
        target: 'http://localhost:8080',
        ws: true,
        changeOrigin: true
      }
    }
  }
});


