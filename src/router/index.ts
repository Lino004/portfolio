import {
  createRouter,
  type RouteComponent,
  type RouteRecordRaw,
  type RouterHistory,
} from 'vue-router'
import { PATHS, routeName } from '@/router/pages'
import { LANGS } from '@/types/i18n'
import type { PageName } from '@/types/router'

/** Hauteur de l'en-tête collant, à garder égale au scroll-margin-top de la CSS. */
const HEADER_OFFSET = 84

const VIEWS: Record<PageName, () => Promise<RouteComponent>> = {
  home: () => import('@/views/ViewHome.vue'),
  projects: () => import('@/views/ViewProjects.vue'),
  cv: () => import('@/views/ViewCv.vue'),
  card: () => import('@/views/ViewCard.vue'),
  notFound: () => import('@/views/ViewNotFound.vue'),
}

const createRoutes = (): RouteRecordRaw[] =>
  (Object.keys(VIEWS) as PageName[]).flatMap((page) =>
    LANGS.map((lang) => ({
      path: PATHS[page][lang],
      name: routeName(page, lang),
      component: VIEWS[page],
      meta: { lang, page, ...(page === 'notFound' && { status: 404 }) },
    })),
  )

const createAppRouter = (history: RouterHistory) => {
  return createRouter({
    history,
    routes: createRoutes(),
    scrollBehavior: (to, from, savedPosition) => {
      const samePage = to.meta.page === from.meta.page
      if (savedPosition) return { ...savedPosition, behavior: 'instant' }
      // Dans la même page, le défilement suit la CSS (fluide, sauf prefers-reduced-motion).
      if (to.hash) {
        return { el: to.hash, top: HEADER_OFFSET, behavior: samePage ? 'auto' : 'instant' }
      }
      if (samePage && to.meta.lang !== from.meta.lang) return false
      return { top: 0, behavior: 'instant' }
    },
  })
}

export default createAppRouter
