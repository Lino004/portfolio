import { expect, test, type Page } from '@playwright/test'
import { hydrated } from './helpers.ts'

const DARK = 'rgb(16, 20, 58)'
const LIGHT = 'rgb(244, 245, 251)'

const background = (page: Page) =>
  page.evaluate(() => getComputedStyle(document.body).backgroundColor)

for (const [colorScheme, color, label] of [
  ['dark', DARK, 'Passer en mode clair'],
  ['light', LIGHT, 'Passer en mode sombre'],
] as const) {
  test.describe(`système en ${colorScheme}`, () => {
    test.use({ colorScheme })

    test('le thème suit le système et la bascule annonce l’autre', async ({ page }) => {
      await page.goto('/')

      expect(await background(page)).toBe(color)
      await expect(page.getByRole('button', { name: label, exact: true })).toBeVisible()
    })
  })
}

test.describe('choix manuel', () => {
  test.use({ colorScheme: 'light' })

  test('la bascule est mémorisée', async ({ page }) => {
    await page.goto('/')
    await hydrated(page)

    await page.getByRole('button', { name: 'Passer en mode sombre' }).click()
    await expect(page.getByRole('button', { name: 'Passer en mode clair' })).toBeVisible()
    expect(await background(page)).toBe(DARK)

    await page.reload()
    expect(await background(page)).toBe(DARK)
  })

  test('aucun flash : le thème mémorisé est posé avant le <body>', async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem('linoo-theme', 'dark')
      new MutationObserver((_, observer) => {
        if (!document.body) return
        observer.disconnect()
        Object.assign(window, { themeAtBody: document.documentElement.dataset.theme })
      }).observe(document, { childList: true, subtree: true })
    })
    await page.goto('/')

    expect(await page.evaluate(() => Reflect.get(window, 'themeAtBody'))).toBe('dark')
  })
})
