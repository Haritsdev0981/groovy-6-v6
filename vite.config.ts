import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const VENDOR_CHUNKS: Record<string, string[]> = {
  'vendor-react': ['react', 'react-dom', 'react-router-dom'],
  'vendor-framer': ['framer-motion'],
  'vendor-three': ['three', '@react-three/fiber', '@react-three/drei'],
  'vendor-form': ['react-hook-form', 'zod', '@hookform/resolvers'],
  'vendor-utils': ['zustand', 'lenis', 'clsx', 'tailwind-merge', 'lucide-react'],
}

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id: string) {
          for (const [chunk, deps] of Object.entries(VENDOR_CHUNKS)) {
            if (deps.some((dep) => id.includes(`/node_modules/${dep}/`))) {
              return chunk
            }
          }
        },
      },
    },
    chunkSizeWarningLimit: 800,
  },
  optimizeDeps: {
    include: ['three', '@react-three/fiber', '@react-three/drei'],
  },
})
