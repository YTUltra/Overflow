import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

const [githubOwner, githubRepo] = process.env.GITHUB_REPOSITORY?.split('/') ?? []
const isUserOrOrganizationPage = githubRepo?.toLowerCase() === `${githubOwner}.github.io`.toLowerCase()
const base = process.env.GITHUB_ACTIONS === 'true' && githubRepo && !isUserOrOrganizationPage
  ? `/${githubRepo}/`
  : '/'

// https://vite.dev/config/
export default defineConfig({
  base,
  plugins: [
    vue(),
    vueDevTools(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    proxy: {
      '/steam-api': {
        target: 'https://steamcommunity.com',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/steam-api/, ''),
      },
    },
  },
})
