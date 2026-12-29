import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  // Relative, so the build works at any path (GitHub Pages serves it from /physics-nutshell/)
  base: './',
  plugins: [react()],
  build: { chunkSizeWarningLimit: 1500 },
  test: { include: ['src/**/*.test.ts'] },
})
