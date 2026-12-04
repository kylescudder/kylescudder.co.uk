import { defineConfig } from 'astro/config'

import tailwindcss from '@tailwindcss/vite'

// https://astro.build/config
export default defineConfig({
  site: process.env.CI ? 'https://kylescudder.co.uk' : 'http://localhost:4321',

  vite: {
    plugins: [tailwindcss()]
  }
})
