import { expect, test, type Page } from '@playwright/test'
import { collectMismatches, hydrated } from './helpers.ts'

const sheet = (page: Page) => page.getByRole('article', { name: /HOUNKANRIN/ })
const profiles = (page: Page) => page.getByRole('navigation', { name: 'Profil du CV' })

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

test.describe('sans JavaScript', () => {
  test.use({ javaScriptEnabled: false })

  test('les profils sont des liens', async ({ page }) => {
    await page.goto('/cv')

    await profiles(page).getByRole('link', { name: 'Frontend' }).click()

    await expect(page).toHaveURL('/cv/frontend')
    await expect(sheet(page)).toContainText('Quadra Diffusion')
  })
})
