import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Static configuration for GitHub Pages (<username>.github.io or subpath)
export default defineConfig({
  plugins: [react()],
  base: './',
  server: {
    watch: {
      usePolling: true,
      interval: 800,
    },
  },
});
