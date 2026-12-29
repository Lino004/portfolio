import type { RouteLocationNormalized, Router } from 'vue-router'
import MESSAGES from '@/i18n'
import { pagePath } from '@/router/head'
import { toPage } from '@/router/pages'
import { jsonScript } from '@/server/html'
import type { ContentApi } from '@/types/content'
import type { SiteOptions } from '@/types/site'

/** Données lues par les moteurs de recherche : la personne sur l'accueil, le fil d'Ariane ailleurs. */
export const createStructuredData = async (
  router: Router,
  route: RouteLocationNormalized,
  api: ContentApi,
  { origin }: SiteOptions,
) => {
  const { lang, page } = route.meta
  const path = pagePath(router, route)
  if (!path || page === 'notFound' || page === 'cvPrint') return undefined

  if (page === 'home') {
    const { identity, pitch, stack } = await api.getHome(lang)
    return {
      '@context': 'https://schema.org',
      '@type': 'ProfilePage',
      url: origin + path,
      inLanguage: lang,
      mainEntity: {
        '@type': 'Person',
        // Le même identifiant dans les deux langues : une seule personne.
        '@id': `${origin}/#mouhayad`,
        name: identity.fullName,
        alternateName: [identity.name, 'Lin·oo'],
        url: `${origin}/`,
        jobTitle: identity.role,
        description: pitch,
        address: { '@type': 'PostalAddress', addressLocality: 'Dakar', addressCountry: 'SN' },
        knowsAbout: stack.flatMap(({ items }) => items),
        knowsLanguage: ['fr', 'en', 'yo'],
        sameAs: identity.links.map(({ url }) => url),
      },
    }
  }

  const t = MESSAGES[lang]
  const crumbs = [
    { name: 'mhyad.com', path: router.resolve(toPage('home', lang)).path },
    { name: page === 'projects' ? t.nav.projects : t[page].title, path },
  ]
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: origin + crumb.path,
    })),
  }
}

export const renderStructuredData = async (
  ...args: Parameters<typeof createStructuredData>
): Promise<string> => {
  const data = await createStructuredData(...args)
  return data ? jsonScript('application/ld+json', data) : ''
}
