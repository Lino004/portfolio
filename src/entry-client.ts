import { hydrate } from '@tanstack/vue-query'
import { nextTick } from 'vue'
import { createWebHistory } from 'vue-router'
import createHttpContentApi from '@/api/http'
import createApp from '@/main'
import loadRoute from '@/router/load'

const api = createHttpContentApi()
const { app, router, queryClient } = createApp(createWebHistory(import.meta.env.BASE_URL), api)

const state = document.getElementById('app-state')?.textContent
if (state) hydrate(queryClient, JSON.parse(state))

await router.isReady()
app.mount('#app')

// La page s'affiche avec ses données. En cas d'échec, elle s'affiche quand même et propose de réessayer.
router.beforeResolve(async (to) => {
  await loadRoute(to, { queryClient, api }).catch(() => {})
})

// Ce que le navigateur ferait seul au chargement d'une page : langue du document et point de départ du focus.
router.afterEach(async (to, from, failure) => {
  if (failure) return
  document.documentElement.lang = to.meta.lang

  const samePage = to.meta.page === from.meta.page
  if (samePage && !to.hash) return
  await nextTick()
  const target = document.getElementById(to.hash.slice(1) || 'contenu')
  if (!target) return
  target.tabIndex = -1
  target.focus({ preventScroll: true })
})
