import { defineConfig } from 'astro/config';
import tailwind from "@astrojs/tailwind";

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
   },
  integrations: [tailwind()]
});
