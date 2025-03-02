import { defineConfig } from 'vite';
import astro from '@astrojs/vite';

export default defineConfig({
  plugins: [astro()],
  server: {
    allowedHosts: ['www.lazafirina.com'], // Agrega tu host aquí
  },
});
