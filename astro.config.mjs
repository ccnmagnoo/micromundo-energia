import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

export default defineConfig({
  output: 'static',
  integrations: [react()],
  vite: {
    build: {
      target: 'es2022',
      chunkSizeWarningLimit: 900,
    },
  },
});
