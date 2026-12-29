import { dehydrate } from '@tanstack/vue-query'
import { createMemoryHistory } from 'vue-router'
import { renderToNodeStream, type SSRContext } from 'vue/server-renderer'
import createApp from '@/main'
import loadRoute from '@/router/load'
import { renderHead } from '@/server/head'
import { jsonScript } from '@/server/html'
import { renderStructuredData } from '@/server/structured-data'
import type { ContentApi } from '@/types/content'
import type { SiteOptions } from '@/types/site'

export async function render(url: string, api: ContentApi, site: SiteOptions) {
  const { app, router, queryClient } = createApp(createMemoryHistory(), api)

  await router.push(url)
  await router.isReady()

  // Données et statut fixés avant d'ouvrir le flux : une fois le premier octet parti, le statut ne change plus.
  const route = router.currentRoute.value
  if (route.redirectedFrom) return { redirect: route.fullPath }

  await loadRoute(route, { queryClient, api })
  const { status = 200, lang, print: noindex = false } = route.meta
  const head =
    renderHead(router, route, site) + (await renderStructuredData(router, route, api, site))
  const ctx: SSRContext = {}

  /** État à relire à l'hydratation ; à appeler une fois le flux terminé. */
  const state = () => {
    const script = jsonScript('application/json', dehydrate(queryClient), 'app-state')
    queryClient.clear()
    return script
  }

  return { stream: renderToNodeStream(app, ctx), status, lang, noindex, head, state, ctx }
}

export { createContact } from '@/server/contact'
export { default as createContentApi } from '@/server/content'
export { readContent } from '@/server/content-routes'
export { createSitemap } from '@/server/sitemap'
export { readVCard } from '@/server/vcard'
