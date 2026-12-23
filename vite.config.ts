import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [vue(), vueDevTools()],
  build: {
    cssCodeSplit: false,
    // Pas d'image en data: ; la CSP n'autorisera que 'self'.
    assetsInlineLimit: 0,
    manifest: !isSsrBuild,
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
}))
