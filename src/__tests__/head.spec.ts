// @vitest-environment node
import { describe, expect, it } from 'vitest'
import { createContentApi, createSitemap, render } from '@/entry-server'
import MESSAGES from '@/i18n'
import type { SiteOptions } from '@/types/site'

const ORIGIN = 'https://mhyad.com'
const api = createContentApi()

const readHead = async (url: string, site: SiteOptions = { origin: ORIGIN }) => {
  const page = await render(url, api, site)
  if ('redirect' in page) throw new Error(`redirection inattendue vers ${page.redirect}`)
  page.stream.destroy()
  return page.head
}

const PAGES = [
  ['/', '/', '/en'],
  ['/en', '/', '/en'],
  ['/projets?tag=pwa', '/projets', '/en/projects'],
  ['/cv/', '/cv', '/en/resume'],
  ['/cv/frontend', '/cv/frontend', '/en/resume/frontend'],
  ['/en/resume/backend', '/cv/backend', '/en/resume/backend'],
  ['/en/card?ref=mail', '/carte', '/en/card'],
] as const

describe('métadonnées', () => {
  it.each(PAGES)('%s a une adresse canonique et ses traductions', async (url, fr, en) => {
    const head = await readHead(url)
    const own = url.startsWith('/en') ? en : fr

    expect(head).toContain(`<link rel="canonical" href="${ORIGIN}${own}">`)
    expect(head).toContain(`<meta property="og:url" content="${ORIGIN}${own}">`)
    expect(head).toContain(`<link rel="alternate" hreflang="fr" href="${ORIGIN}${fr}">`)
    expect(head).toContain(`<link rel="alternate" hreflang="en" href="${ORIGIN}${en}">`)
    expect(head).toContain(`<link rel="alternate" hreflang="x-default" href="${ORIGIN}${fr}">`)
  })

  it('donne à chaque page un titre et une description uniques, de longueur affichable', async () => {
    const heads = await Promise.all(
      ['', '/en'].flatMap((lang) => {
        const [projects, cv, card] = lang
          ? ['/projects', '/resume', '/card']
          : ['/projets', '/cv', '/carte']
        return ['', projects, cv, `${cv}/frontend`, `${cv}/backend`, card].map((path) =>
          readHead(`${lang}${path}` || '/'),
        )
      }),
    )
    const titles = heads.map((head) => /<title>(.+?)<\/title>/.exec(head)?.[1] ?? '')
    const descriptions = heads.map(
      (head) => /name="description" content="(.+?)"/.exec(head)?.[1] ?? '',
    )

    expect(new Set(titles).size).toBe(heads.length)
    expect(new Set(descriptions).size).toBe(heads.length)
    expect(titles.filter(({ length }) => length < 20 || length > 65)).toEqual([])
    expect(descriptions.filter(({ length }) => length < 70 || length > 155)).toEqual([])
  })

  it('partage une image de la langue de la page', async () => {
    expect(await readHead('/cv')).toContain(`content="${ORIGIN}/media/og-fr.png"`)
    expect(await readHead('/en/resume')).toContain(`content="${ORIGIN}/media/og-en.png"`)
  })

  it('n’écrit que le titre pour une page absente ou à imprimer', async () => {
    expect(await readHead('/nimporte')).toBe(`<title>${MESSAGES.fr.titles.notFound}</title>`)
    expect(await readHead('/cv/backend/print')).toBe(
      `<title>${MESSAGES.fr.titles.cv.backend}</title>`,
    )
  })

  it('ne transmet l’adresse des statistiques que si elle est réglée', async () => {
    const stats = {
      url: 'https://stats.mhyad.com',
      websiteId: '3f1c9a52-7d0e-4b8a-9c36-5e2f8d41b7a0',
    }

    expect(await readHead('/')).not.toContain('stats')
    expect(await readHead('/', { origin: ORIGIN, stats })).toContain(
      `<meta name="stats" content="${stats.url}" data-website="${stats.websiteId}">`,
    )
  })
})

const readData = async (url: string) => {
  const [, json = 'null'] =
    /<script type="application\/ld\+json">(.+?)<\/script>/.exec(await readHead(url)) ?? []
  return JSON.parse(json)
}

describe('données structurées', () => {
  it('décrit la même personne dans les deux langues', async () => {
    const [fr, en] = await Promise.all([readData('/'), readData('/en')])

    expect(fr['@type']).toBe('ProfilePage')
    expect(fr.mainEntity).toMatchObject({
      '@type': 'Person',
      '@id': `${ORIGIN}/#mouhayad`,
      name: 'Mouhayad I. HOUNKANRIN AYINLA',
      jobTitle: 'Développeur Fullstack Senior',
    })
    expect(fr.mainEntity.sameAs).toContain('https://github.com/lino004')
    expect(en.mainEntity['@id']).toBe(fr.mainEntity['@id'])
    expect(en.mainEntity.jobTitle).toBe('Senior Fullstack Developer')
  })

  it('donne le fil d’Ariane des autres pages', async () => {
    const { '@type': type, itemListElement } = await readData('/en/resume/frontend')

    expect(type).toBe('BreadcrumbList')
    expect(itemListElement).toEqual([
      { '@type': 'ListItem', position: 1, name: 'mhyad.com', item: `${ORIGIN}/en` },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'My resume',
        item: `${ORIGIN}/en/resume/frontend`,
      },
    ])
  })

  it('n’en donne pas pour une page absente', async () => {
    expect(await readData('/nimporte')).toBeNull()
  })
})

describe('sitemap', () => {
  it('liste les six pages dans les deux langues, et elles existent toutes', async () => {
    const locations = [...createSitemap(ORIGIN).matchAll(/<loc>(.+?)<\/loc>/g)].map(
      ([, url = '']) => url,
    )
    const heads = await Promise.all(locations.map((url) => readHead(new URL(url).pathname)))

    expect(new Set(locations).size).toBe(12)
    heads.forEach((head, index) => {
      expect(head).toContain(`<link rel="canonical" href="${locations[index]}">`)
    })
  })
})
