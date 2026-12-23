import { expect, test, type Page } from '@playwright/test'
import { collectMismatches, hydrated } from './helpers.ts'

const menu = (page: Page) => page.getByRole('navigation', { name: 'Navigation principale' })

const HOMES = [
  { url: '/', ids: ['a-propos', 'stack', 'realisations', 'parcours', 'mon-cv', 'contact'] },
  { url: '/en', ids: ['about', 'stack', 'work', 'experience', 'my-resume', 'contact'] },
]

for (const { url, ids } of HOMES) {
  test(`${url} : les six sections, dans l’ordre du menu, sans écart d’hydratation`, async ({
    page,
  }) => {
    const mismatches = collectMismatches(page)
    await page.goto(url)
    await hydrated(page)

    const found = await page
      .locator('main section[id]')
      .evaluateAll((sections) => sections.map(({ id }) => id))
    expect(found).toEqual(ids)
    expect(mismatches).toEqual([])
  })
}

test('tous les logos se chargent', async ({ page }) => {
  await page.goto('/')
  const logos = page.locator('main img')

  await expect(logos).toHaveCount(6)
  for (const logo of await logos.all()) {
    await logo.scrollIntoViewIfNeeded()
    await expect
      .poll(() => logo.evaluate((image: HTMLImageElement) => image.naturalWidth))
      .toBeGreaterThan(0)
  }
})

test('les miniatures mènent au CV du profil choisi', async ({ page }) => {
  await page.goto('/')
  await hydrated(page)

  await page.getByRole('link', { name: /^CV Backend/ }).click()
  await expect(page).toHaveURL('/cv/backend')

  await page.getByRole('link', { name: 'English' }).click()
  await expect(page).toHaveURL('/en/resume/backend')
})

test.describe('menu actif', () => {
  test.use({ viewport: { width: 1280, height: 900 } })

  test('suit la section lue, dans les deux sens', async ({ page }) => {
    await page.goto('/')
    await hydrated(page)
    const active = menu(page).locator('[aria-current="location"]')
    const scrollTo = (selector: string) =>
      page
        .locator(selector)
        .evaluate((element) => element.scrollIntoView({ block: 'start', behavior: 'instant' }))

    await expect(active).toHaveCount(0)
    await scrollTo('#parcours')
    await expect(active).toHaveText('Parcours')
    await scrollTo('#stack')
    await expect(active).toHaveText('Stack')
    await scrollTo('footer')
    await expect(active).toHaveText('Contact')
    await scrollTo('.pf-hero')
    await expect(active).toHaveCount(0)
  })

  test('s’efface en quittant l’accueil', async ({ page }) => {
    await page.goto('/#mon-cv')
    await hydrated(page)
    const header = menu(page)
    await expect(header.locator('[aria-current="location"]')).toHaveText('CV')

    await header.getByRole('link', { name: 'Projets' }).click()

    await expect(page).toHaveURL('/projets')
    await expect(header.locator('[aria-current="location"]')).toHaveCount(0)
    await expect(header.locator('[aria-current="page"]')).toHaveText('Projets')
  })
})

test.describe('sans JavaScript', () => {
  test.use({ javaScriptEnabled: false })

  test('le contenu des sections est dans la page', async ({ page }) => {
    await page.goto('/')

    await expect(page.getByRole('heading', { level: 2 })).toHaveCount(6)
    await expect(page.getByRole('heading', { name: 'Africa MoMo' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Quadra Diffusion' })).toBeVisible()
    await expect(page.getByRole('link', { name: 'app.africamomo.com' })).toHaveAttribute(
      'href',
      /^https:\/\/app\.africamomo\.com/,
    )
  })
})
