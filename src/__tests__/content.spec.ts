// @vitest-environment node
import { describe, expect, it } from 'vitest'
import createHttpContentApi from '@/api/http'
import createContentApi from '@/server/content'
import { readContent } from '@/server/content-routes'
import { frenchSpacing, monthPeriod, yearPeriod } from '@/server/format'
import { CV_PROFILES, PROJECT_TAGS, type ContentApi } from '@/types/content'
import type { Lang } from '@/types/i18n'

const api = createContentApi({ now: () => new Date('2027-01-01T00:00:00Z') })

const PAGES: [name: string, read: (source: ContentApi, lang: Lang) => Promise<unknown>][] = [
  ['accueil', (source, lang) => source.getHome(lang)],
  ['projets', (source, lang) => source.getProjects(lang)],
  ['carte', (source, lang) => source.getCard(lang)],
  ...CV_PROFILES.map((profile): (typeof PAGES)[number] => [
    `cv ${profile}`,
    (source, lang) => source.getCv(lang, profile),
  ]),
]

/** Structure d'un contenu : chaque texte devient « texte » ou « VIDE », les listes gardent leur longueur. */
const shape = (value: unknown): unknown => {
  if (typeof value === 'string') return value.trim() ? 'texte' : 'VIDE'
  if (Array.isArray(value)) return value.map(shape)
  if (typeof value === 'object' && value !== null) {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, shape(item)]))
  }
  return value === undefined ? 'ABSENT' : typeof value
}

describe('contenu', () => {
  it.each(PAGES)(
    '%s : même structure en français et en anglais, sans texte vide',
    async (_, read) => {
      const [fr, en] = await Promise.all([read(api, 'fr'), read(api, 'en')])

      expect(shape(fr)).toEqual(shape(en))
      expect(JSON.stringify(shape(fr))).not.toMatch(/VIDE|ABSENT/)
    },
  )

  it.each(PROJECT_TAGS)('a au moins un projet pour le filtre %s', async (tag) => {
    const { projects } = await api.getProjects('fr')

    expect(projects.some(({ tags }) => tags.includes(tag))).toBe(true)
  })

  it('présente les cinq projets, et les mêmes sur l’accueil', async () => {
    const { projects } = await api.getProjects('fr')
    const home = await api.getHome('fr')

    expect(projects.map(({ id }) => id)).toEqual([
      'africamomo',
      'affixe',
      'teamwell',
      'georepo',
      'telsig',
    ])
    expect(home.featuredProject.id).toBe('africamomo')
    expect(home.projects.map(({ id }) => id)).toEqual(['affixe', 'teamwell'])
  })

  it('adapte le CV au profil', async () => {
    const [fullstack, backend] = await Promise.all([
      api.getCv('fr', 'fullstack'),
      api.getCv('fr', 'backend'),
    ])

    expect(fullstack.title).toBe('Développeur Fullstack Senior - .NET / Vue.js')
    expect(backend.title).toBe('Développeur Backend Senior - Node.js / .NET')
    expect(fullstack.education).toHaveLength(3)
    expect(backend.education).toHaveLength(2)
    expect(backend.education[0]?.period).toBe('oct. 2020 – juin 2023')
  })

  it('donne l’année courante', async () => {
    expect(await api.getSite()).toEqual({ year: 2027 })
  })
})

describe('mise en forme', () => {
  it('écrit les périodes en années et en mois', () => {
    const past = { start: '2022-02', end: '2024-04' } as const
    const current = { start: '2021-12' } as const

    expect(yearPeriod(past, 'fr')).toBe('2022 - 2024')
    expect(yearPeriod(current, 'en')).toBe('2021 - present')
    expect(monthPeriod(past, 'fr')).toBe('févr. 2022 – avr. 2024')
    expect(monthPeriod(past, 'en')).toBe('Feb 2022 – Apr 2024')
    expect(monthPeriod(current, 'fr')).toBe('déc. 2021 – aujourd’hui')
  })

  it('rend insécable l’espace de la ponctuation double, à toute profondeur', () => {
    expect(frenchSpacing({ list: ['API : REST', '« oui »'], year: 2027 })).toEqual({
      list: ['API\u00a0: REST', '«\u00a0oui\u00a0»'],
      year: 2027,
    })
  })
})

describe('accès HTTP', () => {
  const fetchContent = async (input: RequestInfo | URL) => {
    const path = String(input).replace('/api/content/', '').split('/')
    const content = await readContent(api, path)
    return content === undefined ? new Response(null, { status: 404 }) : Response.json(content)
  }
  const http = createHttpContentApi({ fetch: fetchContent })

  it.each(PAGES)('%s : le navigateur reçoit le contenu du serveur', async (_, read) => {
    expect(await read(http, 'en')).toEqual(await read(api, 'en'))
  })

  it.each([
    'de/home',
    'fr',
    'fr/inconnu',
    'fr/home/plus',
    'fr/cv',
    'fr/cv/designer',
    'fr/cv/backend/plus',
    'site/plus',
    'constructor/home',
  ])('/%s : aucun contenu', async (path) => {
    expect(await readContent(api, path.split('/'))).toBeUndefined()
  })

  it('rejette une réponse en erreur', async () => {
    const failing = createHttpContentApi({ fetch: async () => new Response(null, { status: 503 }) })

    await expect(failing.getSite()).rejects.toThrow('503')
  })
})
