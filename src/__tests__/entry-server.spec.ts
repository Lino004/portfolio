// @vitest-environment node
import { text } from 'node:stream/consumers'
import { describe, expect, it } from 'vitest'
import { createContentApi, render } from '@/entry-server'
import type { ContentApi } from '@/types/content'
import type { Lang } from '@/types/i18n'

const api = createContentApi()
const site = { origin: 'https://mhyad.com' }

const renderPage = async (url: string, source: ContentApi = api) => {
  const page = await render(url, source, site)
  if ('redirect' in page) throw new Error(`redirection inattendue vers ${page.redirect}`)
  const { stream, status, lang, noindex, head, state, ctx } = page
  const html = await text(stream)
  return { html, status, lang, noindex, head, state: state(), ctx }
}

/** Textes assez longs pour ne pas se trouver par hasard dans une classe ou un attribut. */
const longTexts = (value: unknown): string[] => {
  if (typeof value === 'string') return value.length >= 12 ? [value] : []
  return typeof value === 'object' && value !== null ? Object.values(value).flatMap(longTexts) : []
}

describe('render', () => {
  it('rend l’accueil en 200, avec son contenu', async () => {
    const { html, status } = await renderPage('/')

    expect(status).toBe(200)
    expect(html).toContain('Je suis Mouhayad, Développeur Fullstack Senior')
    expect(html).toContain('Je conçois et fais évoluer des SaaS')
  })

  it('rend une route inconnue en 404, pied de page compris', async () => {
    const { html, status } = await renderPage('/nimporte/ou')

    expect(status).toBe(404)
    expect(html).toContain('Page introuvable')
    expect(html).toContain(`© ${new Date().getUTCFullYear()} Mouhayad`)
  })

  it.each<[Lang, string, string, (lang: Lang) => Promise<unknown>]>([
    ['fr', '/', 'en', (lang) => api.getHome(lang)],
    ['en', '/en', 'fr', (lang) => api.getHome(lang)],
    ['fr', '/projets', 'en', (lang) => api.getProjects(lang)],
    ['en', '/en/projects', 'fr', (lang) => api.getProjects(lang)],
    ['fr', '/cv', 'en', (lang) => api.getCv(lang, 'fullstack')],
    ['en', '/en/resume', 'fr', (lang) => api.getCv(lang, 'fullstack')],
    ['fr', '/carte', 'en', (lang) => api.getCard(lang)],
    ['en', '/en/card', 'fr', (lang) => api.getCard(lang)],
  ])('en %s, %s ne contient aucun texte en %s', async (expected, url, _other, read) => {
    const { html, state, lang } = await renderPage(url)
    const own = new Set(longTexts(await read(expected)))
    const foreign = longTexts(await read(expected === 'fr' ? 'en' : 'fr')).filter(
      (item) => !own.has(item),
    )

    expect(lang).toBe(expected)
    expect(foreign).not.toHaveLength(0)
    expect(foreign.filter((item) => (html + state).includes(item))).toEqual([])
    expect(html).toContain(expected === 'fr' ? 'Aller au contenu' : 'Skip to content')
    expect(html).not.toContain(expected === 'fr' ? 'Skip to content' : 'Aller au contenu')
  })

  it.each([
    ['/cv/fullstack', '/cv'],
    ['/en/resume/fullstack?ref=mail', '/en/resume?ref=mail'],
  ])('%s redirige vers %s, sans ouvrir de flux', async (url, redirect) => {
    await expect(render(url, api, site)).resolves.toEqual({ redirect })
  })

  it('n’exclut des moteurs de recherche que la page à imprimer', async () => {
    const [cv, print] = await Promise.all([renderPage('/cv'), renderPage('/cv/fullstack/print')])

    expect([cv.noindex, print.noindex]).toEqual([false, true])
  })

  it('isole deux rendus simultanés', async () => {
    const [home, notFound] = await Promise.all([renderPage('/'), renderPage('/nimporte')])

    expect([home.status, notFound.status]).toEqual([200, 404])
    expect(home.html).not.toContain('Page introuvable')
    expect(notFound.html).toContain('Page introuvable')
    expect(notFound.state).not.toContain('Je conçois')
  })

  it('transmet un état qui ne peut pas fermer sa balise', async () => {
    const hostile = '</script><script>alert(1)</script>'
    const { state } = await renderPage('/', {
      ...api,
      getHome: async (lang) => ({ ...(await api.getHome(lang)), pitch: hostile }),
    })

    expect(state.match(/<\/script>/g)).toHaveLength(1)
    const json = state.replace(/^<script[^>]*>|<\/script>$/g, '')
    expect(longTexts(JSON.parse(json))).toContain(hostile)
  })

  it('échoue avant d’ouvrir le flux si le contenu est indisponible', async () => {
    const failing = { ...api, getHome: () => Promise.reject(new Error('indisponible')) }

    await expect(render('/', failing, site)).rejects.toThrow('indisponible')
  })

  it('collecte les modules rendus pour les preloads', async () => {
    const { ctx } = await renderPage('/')

    expect([...(ctx.modules ?? [])]).toContainEqual(expect.stringContaining('ViewHome.vue'))
  })
})
