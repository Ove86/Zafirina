import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: "https://www.lazafirina.com",
   vite: {
     server: {
       allowedHosts: ["www.lazafirina.com","lazafirina.com"],
     },
     preview: {
       allowedHosts: ["www.lazafirina.com","lazafirina.com"],
     },
     build: {
       rollupOptions: {
         onwarn(warning, warn) {
           // Ignorar advertencias de assets sin resolver en CSS de Tailwind
           if (warning.code === 'ASSET_NOT_FOUND') {
             return;
           }
           warn(warning);
         }
       }
     },
     optimizeDeps: {
       exclude: ['@astrojs/tailwind']
     }
   }
});
