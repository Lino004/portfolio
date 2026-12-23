// @vitest-environment node
import { createMemoryHistory } from 'vue-router'
import { describe, expect, it } from 'vitest'
import createAppRouter from '@/router'
import { cvProfile, toCv } from '@/router/pages'

const router = createAppRouter(createMemoryHistory())

describe('routes', () => {
  it.each([
    ['/', 'fr', 'home'],
    ['/en', 'en', 'home'],
    ['/projets', 'fr', 'projects'],
    ['/en/projects', 'en', 'projects'],
    ['/cv', 'fr', 'cv'],
    ['/en/resume', 'en', 'cv'],
    ['/cv/backend', 'fr', 'cv'],
    ['/en/resume/frontend', 'en', 'cv'],
    ['/cv/designer', 'fr', 'notFound'],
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

describe('CV par profil', () => {
  it.each([
    ['fullstack', '/cv', '/en/resume'],
    ['frontend', '/cv/frontend', '/en/resume/frontend'],
    ['backend', '/cv/backend', '/en/resume/backend'],
  ] as const)('%s : une URL par langue, qui redonne le profil', (profile, fr, en) => {
    const routes = [router.resolve(toCv(profile, 'fr')), router.resolve(toCv(profile, 'en'))]

    expect(routes.map(({ path }) => path)).toEqual([fr, en])
    expect(routes.map(({ params }) => cvProfile(params))).toEqual([profile, profile])
  })
})
