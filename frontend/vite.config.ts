import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  define: {
    'process.env': {},   // ← yeh line add karein
  },
  server: {
    proxy: {
      '/api': 'http://localhost:5000',
    },
  },
});