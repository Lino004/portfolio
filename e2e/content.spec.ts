import { expect, test, type Page } from '@playwright/test'
import { hydrated } from './helpers.ts'

const collectApiCalls = (page: Page) => {
  const paths: string[] = []
  page.on('request', (request) => {
    const { pathname } = new URL(request.url())
    if (pathname.startsWith('/api/')) paths.push(pathname)
  })
  return paths
}

test('le premier chargement n’appelle pas l’API, une navigation l’appelle une fois', async ({
  page,
}) => {
  const calls = collectApiCalls(page)
  await page.goto('/')
  await hydrated(page)
  expect(calls).toEqual([])

  await page.getByRole('link', { name: 'Voir mon CV', exact: true }).click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Mon CV')
  expect(calls).toEqual(['/api/content/fr/cv/fullstack'])

  // Retour : le contenu est encore en cache.
  await page.goBack()
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Je suis Mouhayad')
  expect(calls).toHaveLength(1)
})

test('un contenu indisponible se signale et se recharge', async ({ page }) => {
  await page.route('**/api/content/fr/cv/**', (route) => route.abort())
  await page.goto('/')
  await hydrated(page)

  await page.getByRole('link', { name: 'Voir mon CV', exact: true }).click()
  await expect(page).toHaveURL('/cv')
  await expect(page.getByRole('alert')).toContainText('Le contenu n’a pas pu être chargé.')

  await page.unroute('**/api/content/fr/cv/**')
  await page.getByRole('button', { name: 'Réessayer' }).click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Mon CV')
})

test('l’API met le contenu en cache et répond 404 en JSON hors contenu', async ({ request }) => {
  const known = await request.get('/api/content/en/projects')
  expect(known.status()).toBe(200)
  expect(known.headers()['cache-control']).toBe('public, max-age=300')

  for (const path of ['/api/content/de/home', '/api/content/fr/cv/designer', '/api/inconnu']) {
    const unknown = await request.get(path)
    expect(unknown.status()).toBe(404)
    expect(unknown.headers()['cache-control']).toBe('no-store')
    expect(await unknown.json()).toEqual({ error: 'Route inconnue' })
  }
})
