import { dehydrate } from '@tanstack/vue-query'
import { createMemoryHistory } from 'vue-router'
import { renderToNodeStream, type SSRContext } from 'vue/server-renderer'
import createApp from '@/main'
import loadRoute from '@/router/load'
import type { ContentApi } from '@/types/content'

export async function render(url: string, api: ContentApi) {
  const { app, router, queryClient } = createApp(createMemoryHistory(), api)

  await router.push(url)
  await router.isReady()

  // Données et statut fixés avant d'ouvrir le flux : une fois le premier octet parti, le statut ne change plus.
  const route = router.currentRoute.value
  if (route.redirectedFrom) return { redirect: route.fullPath }

  await loadRoute(route, { queryClient, api })
  const { status = 200, lang, print: noindex = false } = route.meta
  const ctx: SSRContext = {}

  /** État à relire à l'hydratation ; à appeler une fois le flux terminé. */
  const state = () => {
    // Le JSON contient les 6 caractères \u003c, jamais « < » : impossible de fermer la balise.
    const json = JSON.stringify(dehydrate(queryClient)).replace(/</g, '\\u003c')
    queryClient.clear()
    return `<script type="application/json" id="app-state">${json}</script>`
  }

  return { stream: renderToNodeStream(app, ctx), status, lang, noindex, state, ctx }
}

export { createContact } from '@/server/contact'
export { default as createContentApi } from '@/server/content'
export { readContent } from '@/server/content-routes'
export { readVCard } from '@/server/vcard'
