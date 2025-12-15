import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite'; 


import alpinejs from "@astrojs/alpinejs";

import { animate, scroll } from "motion";

// https://astro.build/config
export default defineConfig({
  vite: {  
    plugins: [tailwindcss()],
  },
  integrations: [alpinejs()],
});