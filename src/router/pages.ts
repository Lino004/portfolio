import type { LocationQuery, RouteLocationNamedRaw, RouteParamsGeneric } from 'vue-router'
import { CV_PROFILES, PROJECT_TAGS, type CvProfile, type ProjectTag } from '@/types/content'
import type { Lang } from '@/types/i18n'
import type { PageName, SectionName } from '@/types/router'

export const PATHS: Record<PageName, Record<Lang, string>> = {
  home: { fr: '/', en: '/en' },
  projects: { fr: '/projets', en: '/en/projects' },
  cv: {
    fr: '/cv/:profile(frontend|backend)?',
    en: '/en/resume/:profile(frontend|backend)?',
  },
  // Source des PDF : une adresse par profil, fullstack compris.
  cvPrint: {
    fr: '/cv/:profile(fullstack|frontend|backend)/print',
    en: '/en/resume/:profile(fullstack|frontend|backend)/print',
  },
  card: { fr: '/carte', en: '/en/card' },
  notFound: { fr: '/:pathMatch(.*)*', en: '/en/:pathMatch(.*)*' },
}

/** Fichiers servis par Express, à garder égaux aux routes de `server.ts`. */
export const VCARD_PATHS: Record<Lang, string> = {
  fr: '/mouhayad-linoo.vcf',
  en: '/en/mouhayad-linoo.vcf',
}

/** Fichiers écrits par `scripts/generate-media.ts`, à garder égaux à ses noms. */
export const CARD_IMAGE_PATHS: Record<Lang, string> = {
  fr: '/media/carte-mouhayad-linoo.png',
  en: '/media/card-mouhayad-linoo.png',
}
export const cvPdfPath = (profile: CvProfile, lang: Lang) =>
  `/media/${lang === 'fr' ? 'cv' : 'resume'}-${profile}.pdf`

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

/** Le profil fullstack est servi par /cv : une seule URL par page. */
export const toCv = (profile: CvProfile, lang: Lang): RouteLocationNamedRaw => ({
  ...toPage('cv', lang),
  params: profile === 'fullstack' ? {} : { profile },
})

export const cvProfile = ({ profile }: RouteParamsGeneric): CvProfile =>
  CV_PROFILES.find((known) => known === profile) ?? 'fullstack'

/** Sans catégorie : tous les projets. */
export const toProjects = (tag: ProjectTag | undefined, lang: Lang): RouteLocationNamedRaw => ({
  ...toPage('projects', lang),
  query: tag ? { tag: tag.toLowerCase() } : {},
})

/** Une valeur inconnue équivaut à aucun filtre. */
export const projectTag = ({ tag }: LocationQuery): ProjectTag | undefined =>
  PROJECT_TAGS.find((known) => known.toLowerCase() === tag)

export const toSection = (section: SectionName, lang: Lang): RouteLocationNamedRaw => ({
  ...toPage('home', lang),
  hash: `#${SECTION_IDS[section][lang]}`,
})
