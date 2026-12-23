// @vitest-environment node
import { createMemoryHistory } from 'vue-router'
import { describe, expect, it } from 'vitest'
import createAppRouter from '@/router'

const router = createAppRouter(createMemoryHistory())

describe('routes', () => {
  it.each([
    ['/', 'fr', 'home'],
    ['/en', 'en', 'home'],
    ['/projets', 'fr', 'projects'],
    ['/en/projects', 'en', 'projects'],
    ['/cv', 'fr', 'cv'],
    ['/en/resume', 'en', 'cv'],
    ['/carte', 'fr', 'card'],
    ['/en/card', 'en', 'card'],
    ['/inconnu', 'fr', 'notFound'],
    ['/en/unknown', 'en', 'notFound'],
    // Une adresse n'existe que dans sa langue ; « /english » n'est pas sous /en.
    ['/en/projets', 'en', 'notFound'],
    ['/english', 'fr', 'notFound'],
  ])('%s : langue %s, page %s', (path, lang, page) => {
    const { meta } = router.resolve(path)

    expect(meta).toMatchObject({ lang, page })
    expect(meta.status).toBe(page === 'notFound' ? 404 : undefined)
  })
})
