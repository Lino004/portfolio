import { expect, test, type Page } from '@playwright/test'
import { extractText, getDocumentProxy, getMeta } from 'unpdf'

const CV_PAGES = [
  { url: '/cv', lang: 'fr', title: 'Développeur Fullstack Senior' },
  { url: '/cv/frontend', lang: 'fr', title: 'Développeur Front-end Senior' },
  { url: '/cv/backend', lang: 'fr', title: 'Développeur Backend Senior' },
  { url: '/en/resume', lang: 'en', title: 'Senior Fullstack Developer' },
  { url: '/en/resume/frontend', lang: 'en', title: 'Senior Front-end Developer' },
  { url: '/en/resume/backend', lang: 'en', title: 'Senior Backend Developer' },
]
/** Ordre de lecture attendu : le dernier poste, en page 2, reste sous « Expérience professionnelle ». */
const READING_ORDER = {
  fr: [
    'Compétences',
    'Profil',
    'Expérience professionnelle',
    'Institut Cerco · Cotonou, Bénin',
    'Projet personnel en production',
    'Formation',
    'Langues',
  ],
  en: [
    'Skills',
    'Profile',
    'Professional experience',
    'Institut Cerco · Cotonou, Benin',
    'Personal project in production',
    'Education',
    'Languages',
  ],
}

const pdfLink = (page: Page) => page.getByRole('link', { name: /PDF/ })
const imageLink = (page: Page) => page.getByRole('link', { name: 'Image (PNG)' })

test('le lien de téléchargement suit le profil et la langue', async ({ page }) => {
  await page.goto('/cv')
  await expect(pdfLink(page)).toHaveAttribute('href', '/media/cv-fullstack.pdf')
  await expect(pdfLink(page)).toHaveAttribute(
    'download',
    'CV Fullstack - Mouhayad I. HOUNKANRIN AYINLA.pdf',
  )

  await page.getByRole('link', { name: 'Backend' }).click()
  await expect(pdfLink(page)).toHaveAttribute('href', '/media/cv-backend.pdf')

  await page.getByRole('link', { name: 'English' }).click()
  await expect(pdfLink(page)).toHaveAttribute('href', '/media/resume-backend.pdf')
  await expect(pdfLink(page)).toHaveAttribute('download', /^Resume Backend - /)
})

test('un fichier absent répond 404', async ({ request }) => {
  expect((await request.get('/media/absent.pdf')).status()).toBe(404)
})

test.describe('fichiers générés', () => {
  test.skip(!process.env.CI, 'pnpm build:media ne tourne qu’avec le build de production')
  // Le lien doit suffire, même sans JavaScript.
  test.use({ javaScriptEnabled: false })

  for (const { url, lang, title } of CV_PAGES) {
    test(`${url} : PDF de deux pages, balisé, lisible par un logiciel de tri`, async ({
      page,
      request,
    }) => {
      await page.goto(url)
      const response = await request.get((await pdfLink(page).getAttribute('href')) ?? '')
      expect(response.status()).toBe(200)
      expect(response.headers()['content-type']).toBe('application/pdf')

      const pdf = await getDocumentProxy(new Uint8Array(await response.body()))
      const { text, totalPages } = await extractText(pdf, { mergePages: true })
      const { info } = await getMeta(pdf)

      expect(totalPages).toBe(2)
      expect(info).toMatchObject({ Language: lang })
      expect(info.Title).toContain(`Mouhayad I. HOUNKANRIN AYINLA - ${title}`)
      expect(await (await pdf.getPage(1)).getStructTree()).not.toBeNull()

      expect(text).toMatch(/^Mouhayad I\. HOUNKANRIN AYINLA/)
      expect(text).toContain(title)
      // En-tête de la page 2 : le nom et le titre, une seconde fois.
      const secondPage = (await extractText(pdf)).text[1]
      expect(secondPage).toContain(`Mouhayad I. HOUNKANRIN AYINLA ${title}`)
      const positions = READING_ORDER[lang as 'fr' | 'en'].map((line) =>
        text.search(new RegExp(`^${line}$`, 'm')),
      )
      expect(positions).not.toContain(-1)
      expect(positions).toEqual([...positions].sort((a, b) => a - b))

      expect([...new Set(text.match(/[\w.+-]+@[\w-]+\.[\w.-]+/g))]).toEqual(['lino004@mhyad.com'])
      // Neuf chiffres de suite, séparateurs compris : un numéro de téléphone.
      expect(text).not.toMatch(/(?:\d[ .()-]*){9,}/)
    })
  }

  for (const url of ['/carte', '/en/card']) {
    test(`${url} : image de la carte`, async ({ page, request }) => {
      await page.goto(url)
      const response = await request.get((await imageLink(page).getAttribute('href')) ?? '')

      expect(response.status()).toBe(200)
      expect(response.headers()['content-type']).toBe('image/png')
      const image = await response.body()
      expect([image.readUInt32BE(16), image.readUInt32BE(20)]).toEqual([1440, 1880])
    })
  }

  for (const lang of ['fr', 'en']) {
    test(`image de partage en ${lang}, au format attendu`, async ({ request }) => {
      const response = await request.get(`/media/og-${lang}.png`)

      expect(response.status()).toBe(200)
      const image = await response.body()
      expect([image.readUInt32BE(16), image.readUInt32BE(20)]).toEqual([1200, 630])
      // Au-delà, certains réseaux n'affichent pas l'aperçu.
      expect(image.length).toBeLessThan(300_000)
    })
  }
})
