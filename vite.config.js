import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  base: '/dominant-chat-landing/',
  build: {
    outDir: 'dist'
  }
})