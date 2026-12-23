import { nextTick } from 'vue'
import { createWebHistory } from 'vue-router'
import createApp from '@/main'

const { app, router } = createApp(createWebHistory(import.meta.env.BASE_URL))

await router.isReady()
app.mount('#app')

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
