import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // This repository is hosted at the root of usmant12.github.io.
  base: '/',
});
