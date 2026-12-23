import { createMemoryHistory } from 'vue-router'
import { renderToNodeStream, type SSRContext } from 'vue/server-renderer'
import createApp from '@/main'

export async function render(url: string) {
  const { app, router } = createApp(createMemoryHistory())

  await router.push(url)
  await router.isReady()

  // Fixé avant d'ouvrir le flux : une fois le premier octet parti, le statut ne change plus.
  const status = router.currentRoute.value.meta.status ?? 200
  const ctx: SSRContext = {}

  return { stream: renderToNodeStream(app, ctx), status, ctx }
}
