import { expect, test, type Page } from '@playwright/test'
import { hydrated } from './helpers.ts'

const canonical = (page: Page) => page.locator('link[rel="canonical"]')

test('le titre et l’adresse canonique suivent la navigation', async ({ page, baseURL }) => {
  await page.goto('/')
  await hydrated(page)
  await expect(page).toHaveTitle('Mouhayad HOUNKANRIN AYINLA, Développeur Fullstack Senior')

  await page.getByRole('link', { name: 'Voir mon CV', exact: true }).click()
  await expect(page).toHaveTitle('CV Développeur Fullstack Senior .NET / Vue.js - Mouhayad')
  await expect(canonical(page)).toHaveAttribute('href', `${baseURL}/cv`)

  await page.getByRole('link', { name: 'English' }).click()
  await expect(page).toHaveTitle('Resume, Senior Fullstack Developer .NET / Vue.js - Mouhayad')
  await expect(canonical(page)).toHaveAttribute('href', `${baseURL}/en/resume`)

  await page.goBack()
  await expect(canonical(page)).toHaveAttribute('href', `${baseURL}/cv`)
})

test('un filtre ne change pas l’adresse canonique', async ({ page }) => {
  await page.goto('/projets')
  await hydrated(page)

  await page.getByRole('link', { name: 'PWA' }).first().click()
  await expect(page).toHaveURL('/projets?tag=pwa')
  await expect(canonical(page)).toHaveAttribute('href', 'https://mhyad.com/projets')
})

test('hors production, tout est exclu des moteurs de recherche', async ({ request }) => {
  for (const url of ['/', '/favicon.svg', '/api/content/fr/home', '/sitemap.xml']) {
    expect((await request.get(url)).headers()['x-robots-tag']).toBe('noindex')
  }
  const robots = await request.get('/robots.txt')
  expect(await robots.text()).toBe('User-agent: *\nDisallow:\n')
})
