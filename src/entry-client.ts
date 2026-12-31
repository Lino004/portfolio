import { hydrate } from '@tanstack/vue-query'
import { nextTick } from 'vue'
import { createWebHistory, type RouteLocationNormalized } from 'vue-router'
import createHttpContentApi from '@/api/http'
import createStats from '@/api/stats'
import createApp from '@/main'
import loadRoute from '@/router/load'
import { pagePath, pageTitle } from '@/router/head'
import { STATS_META } from '@/types/site'
import { STATS_KEY } from '@/types/stats'

const api = createHttpContentApi()
const { app, router, queryClient } = createApp(createWebHistory(import.meta.env.BASE_URL), api)

const state = document.getElementById('app-state')?.textContent
if (state) hydrate(queryClient, JSON.parse(state))

// Absente hors production : rien n'est alors envoyé.
const statsMeta = document.querySelector<HTMLMetaElement>(`meta[name="${STATS_META}"]`)
const stats =
  statsMeta && createStats({ url: statsMeta.content, websiteId: statsMeta.dataset.website ?? '' })
if (stats) app.provide(STATS_KEY, stats)

const countPage = (route: RouteLocationNormalized) => {
  if (!route.meta.print) stats?.page(pagePath(router, route) ?? route.path, pageTitle(route))
}

// Le navigateur partage l'adresse canonique : elle doit suivre la page, comme le titre.
const updateHead = (route: RouteLocationNormalized) => {
  document.title = pageTitle(route)
  document.querySelector('link[rel="canonical"]')?.remove()
  const path = pagePath(router, route)
  if (!path) return
  const canonical = Object.assign(document.createElement('link'), {
    rel: 'canonical',
    href: location.origin + path,
  })
  document.head.append(canonical)
}

await router.isReady()
app.mount('#app')
countPage(router.currentRoute.value)

// La page s'affiche avec ses données. En cas d'échec, elle s'affiche quand même et propose de réessayer.
router.beforeResolve(async (to) => {
  await loadRoute(to, { queryClient, api }).catch(() => {})
})

// Ce que le navigateur ferait seul au chargement d'une page : langue, titre et point de départ du focus.
router.afterEach(async (to, from, failure) => {
  if (failure) return
  document.documentElement.lang = to.meta.lang
  if (to.path !== from.path) {
    updateHead(to)
    countPage(to)
  }

  const samePage = to.meta.page === from.meta.page
  if (samePage && !to.hash) return
  await nextTick()
  const target = document.getElementById(to.hash.slice(1) || 'contenu')
  if (!target) return
  target.tabIndex = -1
  target.focus({ preventScroll: true })
})
