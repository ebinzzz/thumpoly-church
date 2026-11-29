import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// BASE_PATH is set by the GitHub Pages workflow (e.g. "/thumpoly-church/").
// Locally and for the FTP deploy it falls back to "/".
export default defineConfig({
  base: process.env.BASE_PATH || '/',
  plugins: [react()],
});
