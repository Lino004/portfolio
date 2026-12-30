import { expect, test, type Page } from '@playwright/test'
import axe, { type AxeResults } from 'axe-core'
import { hydrated } from './helpers.ts'

const PAGES = [
  ['/', '/en'],
  ['/projets', '/en/projects'],
  ['/cv', '/en/resume'],
  ['/cv/backend/print', '/en/resume/backend/print'],
  ['/carte', '/en/card'],
  ['/page-inconnue', '/en/unknown-page'],
].flat()

/** Règles WCAG et bonnes pratiques d'axe. Sur un dégradé, axe ne conclut pas sur le contraste. */
const violations = async (page: Page) => {
  await page.evaluate(axe.source)
  const { violations: found } = await page.evaluate<AxeResults>(
    // Le panneau de Vue DevTools n'existe qu'en développement.
    "axe.run({ exclude: ['#__vue-devtools-container__'] })",
  )
  return found.flatMap(({ id, nodes }) => nodes.map(({ target }) => `${id} : ${target.join(' ')}`))
}

// Sans animation : une couleur en cours de transition fausserait le contraste.
test.use({ contextOptions: { reducedMotion: 'reduce' } })

for (const colorScheme of ['light', 'dark'] as const) {
  test.describe(`thème ${colorScheme}`, () => {
    test.use({ colorScheme })

    for (const url of PAGES) {
      test(url, async ({ page }) => {
        await page.goto(url)
        await hydrated(page)

        expect(await violations(page)).toEqual([])
      })
    }

    test('formulaire en erreur', async ({ page }) => {
      await page.goto('/')
      await hydrated(page)
      await page.getByRole('button', { name: 'Envoyer' }).click()
      await expect(page.getByLabel('Nom')).toHaveAttribute('aria-invalid', 'true')

      expect(await violations(page)).toEqual([])
    })

    test('verso de la carte', async ({ page }) => {
      await page.goto('/carte')
      await hydrated(page)
      await page.getByRole('button', { name: 'Voir le verso' }).click()
      await expect(page.getByRole('button', { name: 'Voir le recto' })).toBeVisible()

      expect(await violations(page)).toEqual([])
    })

    test('menu mobile ouvert', async ({ page, isMobile }) => {
      test.skip(!isMobile, 'pas de menu repliable sur grand écran')
      await page.goto('/')
      await hydrated(page)
      await page.getByRole('button', { name: 'Menu' }).click()

      expect(await violations(page)).toEqual([])
    })
  })
}
