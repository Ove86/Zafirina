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
   }
});
