import type { RouteLocationNormalized, Router } from 'vue-router'
import descriptions from '@/content/descriptions'
import { pagePath, pageTitle } from '@/router/head'
import { cvProfile } from '@/router/pages'
import { frenchSpacing } from '@/server/format'
import { escapeHtml } from '@/server/html'
import { LANGS, type Lang } from '@/types/i18n'
import { STATS_META, type SiteOptions } from '@/types/site'

type Attributes = Record<string, string>

const LOCALES: Record<Lang, string> = { fr: 'fr_FR', en: 'en_US' }
/** Dimensions des images écrites par `scripts/generate-media.ts`. */
const SHARE_IMAGE = { width: '1200', height: '630' }

const tag = (name: string, attributes: Attributes) =>
  `<${name} ${Object.entries(attributes)
    .map(([key, value]) => `${key}="${escapeHtml(value)}"`)
    .join(' ')}>`
const meta = (name: string, content: string) => tag('meta', { name, content })
const property = (name: string, content: string) => tag('meta', { property: name, content })

const describe = ({ meta: { page, lang }, params }: RouteLocationNormalized) => {
  if (page === 'notFound' || page === 'cvPrint') return ''
  const source = page === 'cv' ? descriptions.cv[cvProfile(params)] : descriptions[page]
  const text = typeof source === 'string' ? source : source[lang]
  return lang === 'fr' ? frenchSpacing(text) : text
}

/** Adresses de la page dans chaque langue. Le français sert aussi aux autres langues. */
export const alternates = (path: (lang: Lang) => string | undefined, origin: string) =>
  [...LANGS.map((lang) => [lang, lang] as const), ['x-default', 'fr'] as const].map(
    ([hreflang, lang]) => ({ hreflang, href: `${origin}${path(lang)}` }),
  )

/** Balises propres à la page, écrites avant l'ouverture du flux. */
export const renderHead = (
  router: Router,
  route: RouteLocationNormalized,
  { origin, stats }: SiteOptions,
) => {
  const title = pageTitle(route)
  const path = pagePath(router, route)
  const common = [
    `<title>${escapeHtml(title)}</title>`,
    ...(stats
      ? [tag('meta', { name: STATS_META, content: stats.url, 'data-website': stats.websiteId })]
      : []),
  ]
  if (!path) return common.join('')

  const { lang } = route.meta
  const url = origin + path
  const description = describe(route)
  return [
    ...common,
    meta('description', description),
    tag('link', { rel: 'canonical', href: url }),
    ...alternates((other) => pagePath(router, route, other), origin).map((link) =>
      tag('link', { rel: 'alternate', ...link }),
    ),
    property('og:type', 'website'),
    property('og:site_name', 'mhyad.com'),
    property('og:locale', LOCALES[lang]),
    ...LANGS.filter((other) => other !== lang).map((other) =>
      property('og:locale:alternate', LOCALES[other]),
    ),
    property('og:url', url),
    property('og:title', title),
    property('og:description', description),
    property('og:image', `${origin}/media/og-${lang}.png`),
    property('og:image:width', SHARE_IMAGE.width),
    property('og:image:height', SHARE_IMAGE.height),
    property('og:image:alt', pageTitle({ ...route, meta: { ...route.meta, page: 'home' } })),
    meta('twitter:card', 'summary_large_image'),
  ].join('')
}
