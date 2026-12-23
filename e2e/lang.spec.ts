import { expect, test } from '@playwright/test'
import { collectMismatches, hydrated } from './helpers.ts'

const PAGES = [
  { fr: '/', en: '/en' },
  { fr: '/projets', en: '/en/projects' },
  { fr: '/cv', en: '/en/resume' },
  { fr: '/carte', en: '/en/card' },
]

test.describe('sans JavaScript', () => {
  test.use({ javaScriptEnabled: false })

  for (const { fr, en } of PAGES) {
    test(`${fr} et ${en} se renvoient l’une à l’autre`, async ({ page }) => {
      const response = await page.goto(fr)
      expect(response?.status()).toBe(200)
      await expect(page.locator('html')).toHaveAttribute('lang', 'fr')

      await page.getByRole('link', { name: 'English' }).click()
      await expect(page).toHaveURL(en)
      await expect(page.locator('html')).toHaveAttribute('lang', 'en')

      await page.getByRole('link', { name: 'Français' }).click()
      await expect(page).toHaveURL(fr)
    })
  }

  test('une adresse inconnue sous /en répond 404 en anglais', async ({ page }) => {
    const response = await page.goto('/en/unknown')

    expect(response?.status()).toBe(404)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Page not found')
  })
})

test('changer de langue côté client garde les paramètres et met à jour le document', async ({
  page,
}) => {
  await page.goto('/projets?tag=pwa')
  await hydrated(page)

  await page.getByRole('link', { name: 'English' }).click()

  await expect(page).toHaveURL('/en/projects?tag=pwa')
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Projects I’ve worked on')
})

test('aucun mismatch, page par page', async ({ page }) => {
  const mismatches = collectMismatches(page)

  for (const url of PAGES.flatMap(({ fr, en }) => [fr, en])) {
    await page.goto(url)
    await hydrated(page)
  }

  expect(mismatches).toEqual([])
})
