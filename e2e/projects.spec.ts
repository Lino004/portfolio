import { expect, test, type Page } from '@playwright/test'
import { collectMismatches, hydrated } from './helpers.ts'

const titles = (page: Page) => page.getByRole('main').getByRole('heading', { level: 2 })
const filters = (page: Page) => page.getByRole('navigation', { name: 'Filtrer les projets' })
const current = (page: Page) => filters(page).locator('[aria-current]')

test('un filtre met à jour l’adresse et la liste, sans recharger ni remonter', async ({ page }) => {
  await page.goto('/projets')
  await hydrated(page)
  const requests: string[] = []
  page.on('request', (request) => {
    if (request.isNavigationRequest() || request.url().includes('/api/'))
      requests.push(request.url())
  })
  await expect(titles(page)).toHaveCount(5)
  await page.evaluate(() => scrollTo({ top: 120, behavior: 'instant' }))

  await filters(page).getByRole('link', { name: 'Backend' }).click()

  await expect(page).toHaveURL('/projets?tag=backend')
  await expect(titles(page)).toHaveText([/^Africa MoMo/, /^Affixe/])
  await expect(current(page)).toHaveText('Backend')
  await expect(page.getByRole('main').getByRole('status')).toHaveText('2 projets')
  expect(await page.evaluate(() => scrollY)).toBe(120)
  expect(requests).toEqual([])

  await page.goBack()
  await expect(titles(page)).toHaveCount(5)
  await expect(current(page)).toHaveText('Tous')
})

test('une adresse filtrée s’hydrate sans écart et garde son filtre en anglais', async ({
  page,
}) => {
  const mismatches = collectMismatches(page)
  await page.goto('/projets?tag=pwa')
  await hydrated(page)
  await expect(titles(page)).toHaveCount(2)

  await page.getByRole('link', { name: 'English' }).click()

  await expect(page).toHaveURL('/en/projects?tag=pwa')
  await expect(titles(page)).toHaveCount(2)
  expect(mismatches).toEqual([])
})

test.describe('sans JavaScript', () => {
  test.use({ javaScriptEnabled: false })

  test('les filtres sont des liens, appliqués par le serveur', async ({ page }) => {
    await page.goto('/projets')
    await expect(titles(page)).toHaveCount(5)

    await filters(page).getByRole('link', { name: 'Backend' }).click()
    await expect(page).toHaveURL('/projets?tag=backend')
    await expect(titles(page)).toHaveCount(2)

    await filters(page).getByRole('link', { name: 'Tous' }).click()
    await expect(page).toHaveURL('/projets')
    await expect(titles(page)).toHaveCount(5)
  })

  test('un filtre inconnu équivaut à « Tous »', async ({ page }) => {
    const response = await page.goto('/projets?tag=inconnu')

    expect(response?.status()).toBe(200)
    await expect(titles(page)).toHaveCount(5)
    await expect(current(page)).toHaveText('Tous')
  })
})
