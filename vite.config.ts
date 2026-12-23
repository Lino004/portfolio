import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [vue(), vueDevTools()],
  build: {
    cssCodeSplit: false,
    manifest: !isSsrBuild,
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
}))
