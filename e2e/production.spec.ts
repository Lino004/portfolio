import { spawn, type ChildProcess } from 'node:child_process'
import { once } from 'node:events'
import process from 'node:process'
import { expect, test } from '@playwright/test'

const WEBSITE_ID = '3f1c9a52-7d0e-4b8a-9c36-5e2f8d41b7a0'

// Le serveur des autres tests n'est pas « en production » : celui-ci a ses propres réglages.
test.describe('serveur de production', () => {
  test.skip(!process.env.CI, 'demande le build de production')

  let server: ChildProcess
  let origin: string

  test.beforeAll(async () => {
    origin = `http://localhost:${4300 + test.info().parallelIndex}`
    server = spawn(process.execPath, ['server.ts', '--prod'], {
      env: {
        ...process.env,
        PORT: new URL(origin).port,
        MAIL_TRANSPORT: 'console',
        SITE_ENV: 'production',
        SITE_URL: 'https://exemple.com/',
        STATS_URL: 'https://stats.exemple.com/',
        STATS_WEBSITE_ID: WEBSITE_ID,
      },
      stdio: 'ignore',
    })
    await expect
      .poll(
        () =>
          fetch(`${origin}/healthz`).then(
            ({ ok }) => ok,
            () => false,
          ),
        { timeout: 15_000 },
      )
      .toBe(true)
  })

  test.afterAll(() => {
    server.kill()
  })

  test('les pages sont référencées, sauf celle à imprimer', async ({ request }) => {
    const home = await request.get(`${origin}/`)
    expect(home.headers()['x-robots-tag']).toBeUndefined()
    const html = await home.text()
    expect(html).toContain('<link rel="canonical" href="https://exemple.com/">')
    expect(html).toContain(
      `<meta name="stats" content="https://stats.exemple.com" data-website="${WEBSITE_ID}">`,
    )

    const print = await request.get(`${origin}/cv/fullstack/print`)
    expect(print.headers()['x-robots-tag']).toBe('noindex')
  })

  test('HTTPS est imposé, et seule la mesure d’audience sort du site', async ({ request }) => {
    const headers = (await request.get(`${origin}/`)).headers()

    expect(headers['strict-transport-security']).toBe('max-age=31536000')
    expect(headers['content-security-policy']).toContain(
      "connect-src 'self' https://stats.exemple.com;",
    )
  })

  test('sans identifiant de site, la mesure d’audience empêche le démarrage', async () => {
    const refused = spawn(process.execPath, ['server.ts', '--prod'], {
      env: {
        ...process.env,
        PORT: '0',
        MAIL_TRANSPORT: 'console',
        SITE_ENV: 'production',
        STATS_URL: 'https://stats.exemple.com',
        STATS_WEBSITE_ID: '',
      },
      stdio: 'ignore',
    })

    expect((await once(refused, 'exit'))[0]).toBe(1)
  })

  test('robots.txt annonce le sitemap, et ses adresses répondent', async ({ request }) => {
    const robots = await request.get(`${origin}/robots.txt`)
    expect(await robots.text()).toContain('Sitemap: https://exemple.com/sitemap.xml')

    const sitemap = await request.get(`${origin}/sitemap.xml`)
    expect(sitemap.headers()['content-type']).toContain('application/xml')
    const urls = [...(await sitemap.text()).matchAll(/<loc>https:\/\/exemple\.com(.*?)<\/loc>/g)]
    expect(urls).toHaveLength(12)
    for (const [, path] of urls) {
      expect((await request.get(`${origin}${path}`, { maxRedirects: 0 })).status()).toBe(200)
    }
  })

  test('l’image de partage existe', async ({ request }) => {
    const html = await (await request.get(`${origin}/en`)).text()
    const [, image = ''] =
      /property="og:image" content="https:\/\/exemple\.com(.+?)"/.exec(html) ?? []
    const response = await request.get(origin + image)

    expect(response.status()).toBe(200)
    expect(response.headers()['content-type']).toBe('image/png')
  })
})
