import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' so the built site also works when opened from a sub-folder
// (like the original vit.edu/ICSCSD2027/ path) instead of only from a domain root.
export default defineConfig({
  plugins: [react()],
  base: './',
  server: {
    port: 5173,
    open: false,
  },
});
