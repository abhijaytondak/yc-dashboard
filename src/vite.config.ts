import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    open: true,
  },
  resolve: {
    alias: {
      // Handle figma:asset imports by mapping them to a placeholder
      'figma:asset': '/public/assets',
    },
  },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
