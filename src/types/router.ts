import 'vue-router'
import type { QueryClient } from '@tanstack/vue-query'
import type { InjectionKey, Ref } from 'vue'
import type { RouteLocationNormalized } from 'vue-router'
import type { ContentApi } from '@/types/content'
import type { Lang } from '@/types/i18n'

export type PageName = 'home' | 'projects' | 'cv' | 'cvPrint' | 'card' | 'notFound'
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

/** Section de l'accueil à l'écran, partagée entre la page et le menu. */
export const ACTIVE_SECTION_KEY: InjectionKey<Ref<SectionName | undefined>> =
  Symbol('active-section')

declare module 'vue-router' {
  interface RouteMeta {
    lang: Lang
    page: PageName
    status?: number
    /** Page à imprimer : sans en-tête ni pied de page, et hors des moteurs de recherche. */
    print?: boolean
    loader?: RouteLoader
  }
}
