import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react({
    // Enable Fast Refresh
    fastRefresh: true,
  })],
  server: {
    // Enable HMR
    hmr: {
      port: 5173,
    },
    // Auto-open browser
    open: true,
    // Host configuration for network access
    host: true,
    // Port configuration
    port: 5173,
  },
  // Optimize dependencies for faster HMR
  optimizeDeps: {
    include: ['react', 'react-dom', 'react-router-dom'],
  },
  // Build optimizations
  build: {
    // Generate source maps for better debugging
    sourcemap: true,
    // Optimize chunk splitting
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
          stripe: ['@stripe/stripe-js'],
        },
      },
    },
  },
});