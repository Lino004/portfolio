import { queryOptions } from '@tanstack/vue-query'
import type { ContentApi, CvProfile } from '@/types/content'
import type { Lang } from '@/types/i18n'

export const siteOptions = (api: ContentApi) =>
  queryOptions({ queryKey: ['site'] as const, queryFn: () => api.getSite() })

export const homeOptions = (api: ContentApi, lang: Lang) =>
  queryOptions({ queryKey: ['home', lang] as const, queryFn: () => api.getHome(lang) })

export const projectsOptions = (api: ContentApi, lang: Lang) =>
  queryOptions({ queryKey: ['projects', lang] as const, queryFn: () => api.getProjects(lang) })

export const cvOptions = (api: ContentApi, lang: Lang, profile: CvProfile) =>
  queryOptions({
    queryKey: ['cv', lang, profile] as const,
    queryFn: () => api.getCv(lang, profile),
  })

export const cardOptions = (api: ContentApi, lang: Lang) =>
  queryOptions({ queryKey: ['card', lang] as const, queryFn: () => api.getCard(lang) })
