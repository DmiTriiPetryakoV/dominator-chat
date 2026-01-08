import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  // ВАЖНО: Укажи название твоего репозитория
  base: '/dominator-chat/',
  build: {
    outDir: 'dist',
    emptyOutDir: true
  }
})