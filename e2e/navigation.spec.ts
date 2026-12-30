import { expect, test } from '@playwright/test'
import { hydrated } from './helpers.ts'

test('le lien d’évitement mène au contenu', async ({ page }) => {
  await page.goto('/')
  await hydrated(page)

  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'Aller au contenu' })).toBeFocused()
  await page.keyboard.press('Enter')

  await expect(page.getByRole('main')).toBeFocused()
})

test('l’en-tête reste visible au défilement', async ({ page }) => {
  await page.goto('/')
  await hydrated(page)

  await page.evaluate(() => scrollTo({ top: 600, behavior: 'instant' }))

  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(300)
  await expect(page.getByRole('banner')).toBeInViewport({ ratio: 1 })
})

test('changer de page déplace le focus dans le contenu', async ({ page }) => {
  await page.goto('/')
  await hydrated(page)

  await page.getByRole('link', { name: 'Voir mon CV', exact: true }).click()

  await expect(page).toHaveURL('/cv')
  await expect(page.getByRole('main')).toBeFocused()
})

test('une ancre s’arrête sous l’en-tête', async ({ page }) => {
  await page.goto('/projets')
  await hydrated(page)
  await page.evaluate(() => {
    const link = document.querySelector<HTMLAnchorElement>('nav a[href="/#stack"]')
    link?.click()
  })

  await expect(page).toHaveURL('/#stack')
  await expect
    .poll(async () => Math.round((await page.locator('#stack').boundingBox())?.y ?? -1))
    .toBe(84)
})

test('arriver par une ancre place la section sous l’en-tête', async ({ page }) => {
  await page.goto('/#mon-cv')
  await hydrated(page)

  await expect
    .poll(async () => Math.round((await page.locator('#mon-cv').boundingBox())?.y ?? -1))
    .toBe(84)
})

test.describe('mobile', () => {
  test.use({ viewport: { width: 390, height: 800 } })

  test('le menu s’ouvre, se ferme avec Échap et rend le focus', async ({ page }) => {
    await page.goto('/')
    await hydrated(page)
    const button = page.getByRole('button', { name: 'Menu' })
    const menu = page.getByRole('navigation', { name: 'Navigation mobile' })

    await expect(menu).toBeHidden()
    await button.click()
    await expect(menu).toBeVisible()
    await expect(button).toHaveAttribute('aria-expanded', 'true')

    await page.keyboard.press('Escape')
    await expect(menu).toBeHidden()
    await expect(button).toBeFocused()
  })

  test('Échap ferme le menu même si le bouton n’a pas le focus (Safari)', async ({ page }) => {
    await page.goto('/')
    await hydrated(page)
    const button = page.getByRole('button', { name: 'Menu' })
    await button.click()
    await button.evaluate((element) => element.blur())

    await page.keyboard.press('Escape')
    await expect(page.getByRole('navigation', { name: 'Navigation mobile' })).toBeHidden()
    await expect(button).toBeFocused()
  })

  test('le menu se referme après navigation', async ({ page }) => {
    await page.goto('/')
    await hydrated(page)
    const menu = page.getByRole('navigation', { name: 'Navigation mobile' })

    await page.getByRole('button', { name: 'Menu' }).click()
    await menu.getByRole('link', { name: 'Projets' }).click()

    await expect(page).toHaveURL('/projets')
    await expect(menu).toBeHidden()
  })

  test('aucun défilement horizontal', async ({ page }) => {
    await page.goto('/')

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    )
    expect(overflow).toBe(0)
  })

  test.describe('sans JavaScript', () => {
    test.use({ javaScriptEnabled: false })

    test('la navigation est dépliée, sans bouton inerte', async ({ page }) => {
      await page.goto('/')

      await expect(page.getByRole('navigation', { name: 'Navigation mobile' })).toBeVisible()
      await expect(page.getByRole('button')).toHaveCount(0)
    })
  })
})
