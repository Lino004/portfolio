import process from 'node:process'
import { expect, test, type Page } from '@playwright/test'
import { hydrated } from './helpers.ts'

const PAGES = ['/', '/projets', '/cv', '/cv/backend/print', '/carte', '/page-inconnue']

const collectViolations = (page: Page) => {
  const violations: string[] = []
  page.on('console', (message) => {
    if (message.text().includes('Content Security Policy')) violations.push(message.text())
  })
  return violations
}

test('les en-têtes accompagnent toutes les réponses', async ({ request }) => {
  for (const url of ['/', '/favicon.svg', '/api/content/site', '/api/inconnue', '/page-inconnue']) {
    const headers = (await request.get(url)).headers()

    expect(headers, url).toMatchObject({
      'x-content-type-options': 'nosniff',
      'referrer-policy': 'strict-origin-when-cross-origin',
      'cross-origin-opener-policy': 'same-origin',
    })
    expect(headers['permissions-policy'], url).toContain('camera=()')
    expect(headers['x-powered-by'], url).toBeUndefined()
    // Réservé à la production : un navigateur le retient un an.
    expect(headers['strict-transport-security'], url).toBeUndefined()
  }
})

test.describe('CSP', () => {
  test.skip(!process.env.CI, 'absente en développement')

  test('aucun script en ligne libre, aucun cadre, aucune origine tierce', async ({ request }) => {
    const csp = (await request.get('/')).headers()['content-security-policy'] ?? ''

    expect(csp).toMatch(/script-src 'self' 'sha256-[^' ]+';/)
    expect(csp).toContain("frame-ancestors 'none'")
    expect(csp).toContain("connect-src 'self';")
  })

  for (const url of PAGES) {
    test(`${url} n’enfreint rien`, async ({ page }) => {
      const violations = collectViolations(page)
      await page.goto(url)
      await hydrated(page)

      expect(violations).toEqual([])
    })
  }

  test('un script injecté ne s’exécute pas', async ({ page }) => {
    const violations = collectViolations(page)
    await page.route('/', async (route) => {
      const response = await route.fetch()
      const html = await response.text()
      const injected = '<script>document.documentElement.dataset.injected = "oui"</script></body>'
      await route.fulfill({ response, body: html.replace('</body>', injected) })
    })
    await page.goto('/')
    await hydrated(page)

    await expect(page.locator('html')).not.toHaveAttribute('data-injected')
    expect(violations).toHaveLength(1)
  })
})
