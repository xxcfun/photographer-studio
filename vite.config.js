import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// GitHub Pages 部署时改为仓库名，例如 base: '/photographer-studio/'
export default defineConfig({
  plugins: [vue()],
  base: '/',
})
