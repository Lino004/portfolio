import 'vue-router'
import type { QueryClient } from '@tanstack/vue-query'
import type { RouteLocationNormalized } from 'vue-router'
import type { ContentApi } from '@/types/content'
import type { Lang } from '@/types/i18n'

export type PageName = 'home' | 'projects' | 'cv' | 'card' | 'notFound'
export type SectionName = 'about' | 'stack' | 'projects' | 'experience' | 'cv' | 'contact'

export interface RouteLoaderContext {
  queryClient: QueryClient
  api: ContentApi
}

/** Met en cache les données de la page avant son rendu. */
export type RouteLoader = (
  context: RouteLoaderContext,
  route: RouteLocationNormalized,
) => Promise<unknown>

declare module 'vue-router' {
  interface RouteMeta {
    lang: Lang
    page: PageName
    status?: number
    loader?: RouteLoader
  }
}
