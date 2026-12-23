import 'vue-router'
import type { Lang } from '@/types/i18n'

export type PageName = 'home' | 'projects' | 'cv' | 'card' | 'notFound'
export type SectionName = 'about' | 'stack' | 'projects' | 'experience' | 'cv' | 'contact'

declare module 'vue-router' {
  interface RouteMeta {
    lang: Lang
    page: PageName
    status?: number
  }
}
