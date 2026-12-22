import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' makes the build work at https://<user>.github.io/<any-repo-name>/
export default defineConfig({
  plugins: [react()],
  base: './',
  // Vite 8 defaults to Safari 16.4+; keep supporting older iPhones as before
  build: { target: ['es2020', 'edge88', 'firefox78', 'chrome87', 'safari14'] },
});
