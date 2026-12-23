// @vitest-environment node
import { text } from 'node:stream/consumers'
import { describe, expect, it } from 'vitest'
import { render } from '@/entry-server'

describe('render', () => {
  it('rend l’accueil en 200', async () => {
    const { stream, status } = await render('/')

    expect(status).toBe(200)
    expect(await text(stream)).toContain('Je suis Mouhayad')
  })

  it('rend une route inconnue en 404', async () => {
    const { stream, status } = await render('/nimporte/ou')

    expect(status).toBe(404)
    expect(await text(stream)).toContain('Page introuvable')
  })

  it('isole deux rendus simultanés', async () => {
    const [home, notFound] = await Promise.all([render('/'), render('/nimporte')])
    const [homeHtml, notFoundHtml] = await Promise.all([text(home.stream), text(notFound.stream)])

    expect([home.status, notFound.status]).toEqual([200, 404])
    expect(homeHtml).not.toContain('Page introuvable')
    expect(notFoundHtml).toContain('Page introuvable')
  })

  it('collecte les modules rendus pour les preloads', async () => {
    const { stream, ctx } = await render('/')
    await text(stream)

    expect([...(ctx.modules ?? [])]).toContainEqual(expect.stringContaining('ViewHome.vue'))
  })
})
