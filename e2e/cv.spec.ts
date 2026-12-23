import { expect, test, type Page } from '@playwright/test'
import { collectMismatches, hydrated } from './helpers.ts'

const sheet = (page: Page) => page.getByRole('article', { name: /HOUNKANRIN/ })
const profiles = (page: Page) => page.getByRole('navigation', { name: 'Profil du CV' })
const toast = (page: Page) => page.getByRole('status')

test('changer de profil met à jour l’adresse et la feuille, sans recharger ni remonter', async ({
  page,
}) => {
  const mismatches = collectMismatches(page)
  await page.goto('/cv')
  await hydrated(page)
  let reloads = 0
  page.on('request', (request) => {
    if (request.isNavigationRequest()) reloads++
  })
  await expect(sheet(page)).toContainText('Développeur Fullstack Senior')
  await expect(sheet(page)).toContainText('mhyad.com/cv')
  await page.evaluate(() => scrollTo({ top: 120, behavior: 'instant' }))

  await profiles(page).getByRole('link', { name: 'Backend' }).click()

  await expect(page).toHaveURL('/cv/backend')
  await expect(sheet(page)).toContainText('mhyad.com/cv/backend')
  await expect(profiles(page).locator('[aria-current]')).toHaveText('Backend')
  expect(await page.evaluate(() => scrollY)).toBe(120)
  expect(reloads).toBe(0)
  expect(mismatches).toEqual([])
})

test('/cv/fullstack redirige en 301, un profil inconnu répond 404', async ({ request }) => {
  for (const [url, location] of [
    ['/cv/fullstack', '/cv'],
    ['/en/resume/fullstack', '/en/resume'],
  ] as const) {
    const response = await request.get(url, { maxRedirects: 0 })
    expect(response.status()).toBe(301)
    expect(response.headers().location).toBe(location)
  }

  for (const url of ['/cv/designer', '/en/resume/designer', '/cv/designer/print']) {
    expect((await request.get(url)).status()).toBe(404)
  }
})

test('partager copie l’adresse du profil affiché', async ({ page, context, baseURL }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.goto('/cv/frontend?ref=mail')
  await hydrated(page)

  await page.getByRole('button', { name: 'Partager' }).click()

  await expect(toast(page)).toHaveText('Lien du CV copié')
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(`${baseURL}/cv/frontend`)
  await expect(toast(page)).toBeEmpty()
})

test('une copie refusée se signale', async ({ page }) => {
  await page.addInitScript(() => {
    navigator.clipboard.writeText = () => Promise.reject(new Error('refusé'))
  })
  await page.goto('/en/resume')
  await hydrated(page)

  await page.getByRole('button', { name: 'Share' }).click()

  await expect(toast(page)).toHaveText('Could not copy: the link is in the address bar.')
})

test.describe('sans JavaScript', () => {
  test.use({ javaScriptEnabled: false })

  test('les profils sont des liens, et le bouton de partage est masqué', async ({ page }) => {
    await page.goto('/cv')
    await expect(page.getByRole('button', { name: 'Partager' })).toBeHidden()

    await profiles(page).getByRole('link', { name: 'Frontend' }).click()

    await expect(page).toHaveURL('/cv/frontend')
    await expect(sheet(page)).toContainText('Quadra Diffusion')
  })
})

test('la page à imprimer montre la feuille seule, hors des moteurs de recherche', async ({
  page,
}) => {
  const mismatches = collectMismatches(page)
  const response = await page.goto('/en/resume/backend/print')
  await hydrated(page)

  expect(response?.headers()['x-robots-tag']).toBe('noindex')
  await expect(page.getByRole('banner')).toHaveCount(0)
  await expect(page.getByRole('contentinfo')).toHaveCount(0)
  await expect(page.getByRole('heading', { level: 1 })).toContainText('HOUNKANRIN')
  await expect(page.getByRole('heading', { level: 2 })).toHaveText([
    /Skills$/,
    /Education$/,
    /Languages$/,
    /Interests$/,
    /Profile$/,
    /Professional experience$/,
    /Personal project in production$/,
  ])
  expect(mismatches).toEqual([])
})
