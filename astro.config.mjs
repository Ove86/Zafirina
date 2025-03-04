import { defineConfig } from 'astro/config';

import tailwind from "@astrojs/tailwind";

// https://astro.build/config
export default defineConfig({
  site: "https://www.lazafirina.com",
   vite: {
     server: {
       allowedHosts: true,
     },
     preview: {
       allowedHosts: true,
       port: 4321,
     },
   },
  integrations: [tailwind()]
});
