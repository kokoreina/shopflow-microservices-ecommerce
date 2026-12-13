import { defineConfig } from 'vite';
export default defineConfig({
  base: '/admin/',
  server: { hmr: false, proxy: { '/api': 'http://api-gateway:3000' } },
});
