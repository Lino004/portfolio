import { readFile } from 'node:fs/promises'
import { expect, test, type Page } from '@playwright/test'
import { collectMismatches, hydrated } from './helpers.ts'

const front = (page: Page) => page.getByRole('region', { name: 'Recto de la carte' })
const back = (page: Page) => page.getByRole('region', { name: 'Verso de la carte' })
/** Face cachée : ni cliquable, ni atteignable au clavier, ni lue par un lecteur d'écran. */
const hiddenFace = (page: Page) => page.locator('.ln-bcard__face[inert]')
const flip = (page: Page) => page.getByRole('button', { name: /^Voir le/ })

const cardBox = async (page: Page) => {
  const box = await page.locator('.ln-bcard').boundingBox()
  if (!box) throw new Error('carte absente')
  return box
}

/** Glisse depuis un coin sans lien, d'une part de la largeur de la carte. */
const drag = async (page: Page, share: number) => {
  const { x, y, width, height } = await cardBox(page)
  const startX = x + width * (share > 0 ? 0.1 : 0.9)
  await page.mouse.move(startX, y + height * 0.6)
  await page.mouse.down()
  await page.mouse.move(startX + width * share, y + height * 0.6, { steps: 5 })
  await page.mouse.up()
}

test('le bouton retourne la carte, seule la face visible reste accessible', async ({ page }) => {
  const mismatches = collectMismatches(page)
  await page.goto('/carte')
  await hydrated(page)

  await expect(hiddenFace(page)).toHaveAttribute('aria-label', 'Verso de la carte')

  await flip(page).click()
  await expect(hiddenFace(page)).toHaveAttribute('aria-label', 'Recto de la carte')
  await expect(back(page).getByRole('img', { name: /QR code/ })).toHaveCount(1)
  await expect(flip(page)).toHaveText('↻Voir le recto')

  await flip(page).click()
  await expect(hiddenFace(page)).toHaveAttribute('aria-label', 'Verso de la carte')
  expect(mismatches).toEqual([])
})

test('un glissement franc ou un clic retourne la carte, pas un petit glissement', async ({
  page,
}) => {
  await page.goto('/carte')
  await hydrated(page)

  await drag(page, 0.1)
  await expect(hiddenFace(page)).toHaveAttribute('aria-label', 'Verso de la carte')

  await drag(page, 0.5)
  await expect(hiddenFace(page)).toHaveAttribute('aria-label', 'Recto de la carte')

  await drag(page, -0.5)
  await expect(hiddenFace(page)).toHaveAttribute('aria-label', 'Verso de la carte')

  const { x, y, width, height } = await cardBox(page)
  await page.mouse.click(x + width * 0.1, y + height * 0.6)
  await expect(hiddenFace(page)).toHaveAttribute('aria-label', 'Recto de la carte')
})

test('un défilement au doigt commencé sur la carte ne la retourne pas', async ({ page }) => {
  await page.goto('/carte')
  await hydrated(page)

  await page.locator('.ln-bcard').evaluate((card) => {
    const options = { pointerId: 1, pointerType: 'touch', bubbles: true, clientX: 60, clientY: 60 }
    card.setPointerCapture = () => {}
    card.dispatchEvent(new PointerEvent('pointerdown', options))
    card.dispatchEvent(new PointerEvent('pointercancel', options))
  })

  await expect(hiddenFace(page)).toHaveAttribute('aria-label', 'Verso de la carte')
})

test('la carte ne s’incline pas si les animations sont réduites', async ({ page }) => {
  const transform = () => page.locator('.ln-bcard__inner').evaluate((card) => card.style.transform)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/carte')
  await hydrated(page)
  const { x, y, width, height } = await cardBox(page)

  await page.mouse.move(x + width * 0.9, y + height * 0.1)
  expect(await transform()).toBe('rotateX(0deg) rotateY(0deg)')

  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.mouse.move(x + width * 0.8, y + height * 0.1)
  await expect.poll(transform).toBe('rotateX(5.6deg) rotateY(6deg)')
})

for (const { url, file, title } of [
  { url: '/carte', file: '/mouhayad-linoo.vcf', title: 'Développeur Fullstack Senior' },
  { url: '/en/card', file: '/en/mouhayad-linoo.vcf', title: 'Senior Fullstack Developer' },
]) {
  test(`${url} propose sa vCard`, async ({ page, request }) => {
    await page.goto(url)

    const [download] = await Promise.all([
      page.waitForEvent('download'),
      page.getByRole('link', { name: /vCard/ }).click(),
    ])

    expect(new URL(download.url()).pathname).toBe(file)
    expect(download.suggestedFilename()).toBe('mouhayad-linoo.vcf')
    expect(await readFile(await download.path(), 'utf-8')).toContain(`TITLE:${title}`)
    expect((await request.get(file)).headers()['content-type']).toBe('text/vcard; charset=utf-8')
  })
}

test.describe('sans JavaScript', () => {
  test.use({ javaScriptEnabled: false })

  test('les deux faces s’affichent l’une sous l’autre, sans bouton inerte', async ({ page }) => {
    await page.goto('/carte')

    await expect(page.getByRole('main').getByRole('button')).toHaveCount(0)
    const [top, bottom] = await Promise.all([front(page).boundingBox(), back(page).boundingBox()])
    expect(bottom?.y).toBeGreaterThan((top?.y ?? 0) + (top?.height ?? 0))
    await expect(page.getByRole('link', { name: /vCard/ })).toBeVisible()
  })
})
