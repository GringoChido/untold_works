import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => ({
  plugins: [react()],
  build: {
    // UNTOLD_DIST builds outside the cloud-synced Documents folder; see npm run build:publish.
    outDir: loadEnv(mode, '.', 'UNTOLD_').UNTOLD_DIST || 'dist',
    emptyOutDir: true,
    rollupOptions: {
      output: {
        manualChunks: { vendor: ['react', 'react-dom', 'react-router-dom'] },
      },
    },
  },
  server: { port: 3000 },
}));
