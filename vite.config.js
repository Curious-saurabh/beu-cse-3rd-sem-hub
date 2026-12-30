import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Use relative base path so the built bundle deploys cleanly to any GitHub Pages subpath
export default defineConfig({
  plugins: [react()],
  base: './',
});
