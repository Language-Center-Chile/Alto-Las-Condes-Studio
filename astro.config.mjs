import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';

export default defineConfig({
  site: 'https://tozzty-ui.github.io',
  base: '/Alto-Las-Condes-Studio',
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [react()],
});