import { QueryClient, VueQueryPlugin } from '@tanstack/vue-query'
import { createSSRApp } from 'vue'
import type { RouterHistory } from 'vue-router'
import App from '@/App.vue'
import createAppRouter from '@/router'
import { CONTENT_API_KEY, type ContentApi } from '@/types/content'

const createApp = (history: RouterHistory, api: ContentApi) => {
  const app = createSSRApp(App)
  const router = createAppRouter(history)
  // Le contenu ne change qu'au déploiement : jamais périmé pendant une visite.
  const queryClient = new QueryClient({
    defaultOptions: { queries: { staleTime: Infinity, retry: 1 } },
  })

  app.use(router)
  app.use(VueQueryPlugin, { queryClient })
  app.provide(CONTENT_API_KEY, api)

  return { app, router, queryClient }
}

export default createApp
