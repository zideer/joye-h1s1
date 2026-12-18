import { defineConfig } from 'vite';

// GitHub Pages 项目站点地址：https://zideer.github.io/joye-h1s1/
export default defineConfig({
  base: '/joye-h1s1/',
  server: {
    port: 5191,
    open: false
  },
  preview: {
    port: 4191
  },
  build: {
    outDir: 'dist',
    assetsInlineLimit: 4096,
    chunkSizeWarningLimit: 900
  }
});
