import { expect, test } from '@playwright/test'
import { collectMismatches, hydrated } from './helpers.ts'

test.describe('sans JavaScript', () => {
  // Aucun script exécuté : tout ce qui s'affiche vient du HTML rendu par le serveur.
  test.use({ javaScriptEnabled: false })

  test('l’accueil est rendu par le serveur', async ({ page }) => {
    await page.goto('/')

    await expect(page.getByRole('heading', { level: 1 })).toContainText('Je suis Mouhayad')
  })
})

test('l’hydratation ne produit aucun mismatch', async ({ page }) => {
  const mismatches = collectMismatches(page)

  await page.goto('/')
  await hydrated(page)

  expect(mismatches).toEqual([])
})
