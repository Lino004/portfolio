import type { RouteLocationNamedRaw } from 'vue-router'
import type { Lang } from '@/types/i18n'
import type { PageName, SectionName } from '@/types/router'

export const PATHS: Record<PageName, Record<Lang, string>> = {
  home: { fr: '/', en: '/en' },
  projects: { fr: '/projets', en: '/en/projects' },
  cv: { fr: '/cv', en: '/en/resume' },
  card: { fr: '/carte', en: '/en/card' },
  notFound: { fr: '/:pathMatch(.*)*', en: '/en/:pathMatch(.*)*' },
}

/** Ancres des sections de l'accueil. */
export const SECTION_IDS: Record<SectionName, Record<Lang, string>> = {
  about: { fr: 'a-propos', en: 'about' },
  stack: { fr: 'stack', en: 'stack' },
  projects: { fr: 'realisations', en: 'work' },
  experience: { fr: 'parcours', en: 'experience' },
  cv: { fr: 'mon-cv', en: 'my-resume' },
  contact: { fr: 'contact', en: 'contact' },
}

export const routeName = (page: PageName, lang: Lang) => `${page}.${lang}`

export const toPage = (page: Exclude<PageName, 'notFound'>, lang: Lang): RouteLocationNamedRaw => ({
  name: routeName(page, lang),
})

export const toSection = (section: SectionName, lang: Lang): RouteLocationNamedRaw => ({
  ...toPage('home', lang),
  hash: `#${SECTION_IDS[section][lang]}`,
})
