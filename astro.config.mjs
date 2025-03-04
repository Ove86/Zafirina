import { defineConfig } from 'astro/config';

import tailwind from "@astrojs/tailwind";

// https://astro.build/config
export default defineConfig({
  site: "www.lazafirina.com",
   vite: {
     server: {
       allowedHosts: true,
     },
     preview: {
       allowedHosts: true
     },
   },
  integrations: [tailwind()]
});
