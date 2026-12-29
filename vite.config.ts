import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const portrait = readFileSync(new URL('./public/portrait.jpg', import.meta.url));
const portraitVersion = createHash('sha256').update(portrait).digest('hex').slice(0, 12);

export default defineConfig({
  plugins: [react()],
  // This repository is hosted at the root of usmant12.github.io.
  base: '/',
  define: {
    __PORTRAIT_URL__: JSON.stringify(`/portrait.jpg?v=${portraitVersion}`),
  },
});
