import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Refer to this main Documentation - https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        // Hash-only names: some songs have spaces or "ñ", which can break URLs on a host
        assetFileNames: 'assets/[hash][extname]',
      },
    },
  },
})
