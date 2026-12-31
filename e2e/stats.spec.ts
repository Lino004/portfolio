import { expect, test, type Page } from '@playwright/test'
import { hydrated } from './helpers.ts'

const STATS_URL = 'https://stats.example'
const WEBSITE_ID = '3f1c9a52-7d0e-4b8a-9c36-5e2f8d41b7a0'

type Hit = { website: string; url: string; title?: string; name?: string; referrer?: string }

/** Active la mesure comme le ferait le serveur de production, et relève les envois. */
const collectHits = async (page: Page) => {
  const hits: Hit[] = []
  await page.route(`${STATS_URL}/**`, async (route) => {
    const { payload }: { payload: Hit } = route.request().postDataJSON()
    hits.push(payload)
    await route.fulfill({ status: 200, body: '' })
  })
  await page.route(
    ({ pathname }) => ['/', '/cv'].includes(pathname),
    async (route) => {
      const response = await route.fetch()
      const html = await response.text()
      const headers = response.headers()
      const csp = headers['content-security-policy']
      if (csp) {
        headers['content-security-policy'] = csp.replace('connect-src', `connect-src ${STATS_URL}`)
      }
      await route.fulfill({
        response,
        headers,
        body: html.replace(
          '</title>',
          `</title><meta name="stats" content="${STATS_URL}" data-website="${WEBSITE_ID}">`,
        ),
      })
    },
  )
  return hits
}

/** Nom de l'événement, ou adresse de la page vue. */
const names = (hits: Hit[]) => hits.map(({ name, url }) => name ?? url)

test('le pied de page informe de la mesure d’audience', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('contentinfo')).toContainText(
    'Mesure d’audience anonyme, sans cookie',
  )
  await page.goto('/en/card')
  await expect(page.getByRole('contentinfo')).toContainText('Anonymous, cookie-free analytics')
})

test('sans réglage, aucune requête ne quitte le site', async ({ page, baseURL }) => {
  const foreign: string[] = []
  page.on('request', (request) => {
    if (!request.url().startsWith(baseURL ?? '')) foreign.push(request.url())
  })
  await page.goto('/')
  await hydrated(page)
  await page.getByRole('link', { name: 'Voir mon CV', exact: true }).click()
  await expect(page).toHaveURL('/cv')

  expect(foreign.filter((url) => url.startsWith('http'))).toEqual([])
})

test('chaque page est comptée une fois, ni les ancres ni les filtres', async ({ page }) => {
  const hits = await collectHits(page)
  await page.goto('/?utm_source=cv', { referer: 'https://www.linkedin.com/' })
  await hydrated(page)
  await expect.poll(() => names(hits)).toEqual(['/?utm_source=cv'])
  expect(hits[0]).toMatchObject({
    title: 'Mouhayad HOUNKANRIN AYINLA, Développeur Fullstack Senior',
    website: WEBSITE_ID,
    referrer: 'https://www.linkedin.com/',
  })

  await page.getByRole('link', { name: 'Voir mes projets' }).first().click()
  await page.getByRole('link', { name: 'Voir tous les projets' }).first().click()
  await expect(page).toHaveURL('/projets')
  await page.getByRole('link', { name: 'PWA' }).first().click()
  await expect(page).toHaveURL('/projets?tag=pwa')
  await page.getByRole('link', { name: 'English' }).click()

  await expect.poll(() => names(hits)).toEqual(['/?utm_source=cv', '/projets', '/en/projects'])
  // La provenance n'est donnée qu'avec la première page.
  expect(hits[1]).not.toHaveProperty('referrer')
})

test('un CV téléchargé et un profil ouvert sont des événements', async ({ page, context }) => {
  await context.route('https://github.com/**', (route) => route.fulfill({ body: '' }))
  const hits = await collectHits(page)
  await page.route('**/media/*.pdf', (route) =>
    route.fulfill({ contentType: 'application/pdf', body: '%PDF-1.4' }),
  )
  await page.goto('/cv')
  await hydrated(page)

  await page.getByRole('link', { name: /PDF/ }).click()
  await page.getByRole('link', { name: 'github.com/lino004' }).click()

  await expect
    .poll(() => names(hits))
    .toEqual(['/cv', 'telechargement/cv-fullstack.pdf', 'profil/github'])
  // Un événement est rattaché à la page où il a lieu.
  expect(hits.map(({ url }) => url)).toEqual(['/cv', '/cv', '/cv'])
})

test('un message envoyé est compté, sans rien de ce qui a été saisi', async ({ page }) => {
  const hits = await collectHits(page)
  await page.route('**/api/contact', (route) => route.fulfill({ status: 204 }))
  await page.goto('/')
  await hydrated(page)

  await page.getByLabel('Nom').fill('Camille Exemple')
  await page.getByLabel('Email', { exact: true }).fill('camille@exemple.com')
  await page.getByLabel('Message').fill('Bonjour, un poste à vous proposer.')
  await page.getByRole('button', { name: 'Envoyer' }).click()

  await expect.poll(() => names(hits)).toEqual(['/', 'contact/message-envoye'])
  expect(JSON.stringify(hits)).not.toMatch(/camille|bonjour/i)
})

test('un service en panne ne gêne pas la visite', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', ({ message }) => {
    // Rechargement à chaud de Vite, en développement seulement.
    if (!message.startsWith('WebSocket')) errors.push(message)
  })
  await collectHits(page)
  await page.unroute(`${STATS_URL}/**`)
  await page.route(`${STATS_URL}/**`, (route) => route.abort())
  await page.goto('/')
  await hydrated(page)

  await page.getByRole('link', { name: 'Voir mon CV', exact: true }).click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Mon CV')
  expect(errors).toEqual([])
})
