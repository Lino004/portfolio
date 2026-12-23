import { expect, test } from '@playwright/test'
import { collectMismatches, hydrated } from './helpers.ts'

test('une route inconnue répond 404, sans mismatch', async ({ page }) => {
  const mismatches = collectMismatches(page)

  const response = await page.goto('/nimporte/ou')
  await hydrated(page)

  expect(response?.status()).toBe(404)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Page introuvable')
  expect(mismatches).toEqual([])
})

test('« Retour à l’accueil » navigue côté client', async ({ page }) => {
  await page.goto('/nimporte')
  await hydrated(page)

  await page.getByRole('link', { name: 'Retour à l’accueil' }).click()

  await expect(page).toHaveURL('/')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Je suis Mouhayad')
})
