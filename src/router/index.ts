import {
  createRouter,
  type RouteComponent,
  type RouteRecordRaw,
  type RouterHistory,
} from 'vue-router'
import { cardOptions, cvOptions, homeOptions, projectsOptions } from '@/queries/content'
import { cvProfile, PATHS, routeName, toCv } from '@/router/pages'
import { LANGS } from '@/types/i18n'
import type { PageName, RouteLoader } from '@/types/router'

/** Hauteur de l'en-tête collant, à garder égale au scroll-margin-top de la CSS. */
const HEADER_OFFSET = 84

const VIEWS: Record<PageName, () => Promise<RouteComponent>> = {
  home: () => import('@/views/ViewHome.vue'),
  projects: () => import('@/views/ViewProjects.vue'),
  cv: () => import('@/views/ViewCv.vue'),
  cvPrint: () => import('@/views/ViewCvPrint.vue'),
  card: () => import('@/views/ViewCard.vue'),
  notFound: () => import('@/views/ViewNotFound.vue'),
}

const loadCv: RouteLoader = ({ queryClient, api }, { meta, params }) =>
  queryClient.ensureQueryData(cvOptions(api, meta.lang, cvProfile(params)))

const LOADERS: Partial<Record<PageName, RouteLoader>> = {
  home: ({ queryClient, api }, { meta }) =>
    queryClient.ensureQueryData(homeOptions(api, meta.lang)),
  projects: ({ queryClient, api }, { meta }) =>
    queryClient.ensureQueryData(projectsOptions(api, meta.lang)),
  cv: loadCv,
  cvPrint: loadCv,
  card: ({ queryClient, api }, { meta }) =>
    queryClient.ensureQueryData(cardOptions(api, meta.lang)),
}

const createRoutes = (): RouteRecordRaw[] =>
  (Object.keys(VIEWS) as PageName[]).flatMap((page) =>
    LANGS.map((lang) => ({
      path: PATHS[page][lang],
      name: routeName(page, lang),
      component: VIEWS[page],
      meta: {
        lang,
        page,
        loader: LOADERS[page],
        status: page === 'notFound' ? 404 : undefined,
        print: page === 'cvPrint',
      },
    })),
  )

/** Une seule URL pour le profil fullstack ; le serveur répond 301. */
const createRedirects = (): RouteRecordRaw[] =>
  LANGS.map((lang) => ({
    path: PATHS.cv[lang].replace(/:profile.*/, 'fullstack'),
    redirect: toCv('fullstack', lang),
  }))

const createAppRouter = (history: RouterHistory) => {
  return createRouter({
    history,
    routes: [...createRoutes(), ...createRedirects()],
    scrollBehavior: (to, from, savedPosition) => {
      const samePage = to.meta.page === from.meta.page
      if (savedPosition) return { ...savedPosition, behavior: 'instant' }
      // Fluide ici, jamais en CSS : au chargement, l'animation du navigateur s'ajouterait à ce déplacement.
      if (to.hash) {
        const smooth = samePage && !matchMedia('(prefers-reduced-motion: reduce)').matches
        return { el: to.hash, top: HEADER_OFFSET, behavior: smooth ? 'smooth' : 'instant' }
      }
      // Langue, filtre ou profil : la page reste où elle est.
      const sameUrl = to.path === from.path && to.query.tag === from.query.tag
      if (samePage && !sameUrl) return false
      return { top: 0, behavior: 'instant' }
    },
  })
}

export default createAppRouter
