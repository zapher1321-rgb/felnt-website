import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react({
    jsxRuntime: 'automatic',
  })],
  server: {
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:8765',
        changeOrigin: true,
        secure: false,
      },
    },
  },
  build: {
    // Generate hidden source maps for production stack trace readability.
    // Upload them to Sentry via `sentry-cli sourcemap upload` in CI/CD.
    sourcemap: 'hidden',
  },
})
