import { randomBytes } from 'node:crypto'
import { expect, test, type Page } from '@playwright/test'
import { collectMismatches, hydrated } from './helpers.ts'

const MESSAGE = { name: 'Awa', email: 'awa@example.com', message: 'Bonjour, un poste en remote.' }

/** Un visiteur différent par test : la limite de débit est comptée par adresse. */
const visitor = () => ({
  'X-Forwarded-For': `2001:db8:${randomBytes(2).toString('hex')}:${randomBytes(2).toString('hex')}::1`,
})

const form = (page: Page) => ({
  name: page.getByLabel('Nom', { exact: true }),
  email: page.getByLabel('Email', { exact: true }),
  message: page.getByLabel('Message', { exact: true }),
  submit: page.locator('#contact').getByRole('button', { name: /^Envo/ }),
  status: page.locator('#contact').getByRole('status'),
})

const fill = async (page: Page) => {
  const { name, email, message } = form(page)
  await name.fill(MESSAGE.name)
  await email.fill(MESSAGE.email)
  await message.fill(MESSAGE.message)
}

test.describe('POST /api/contact', () => {
  test('204 pour un message valide, sans cache', async ({ request }) => {
    const response = await request.post('/api/contact', { data: MESSAGE, headers: visitor() })

    expect(response.status()).toBe(204)
    expect(response.headers()['cache-control']).toBe('no-store')
  })

  test('400 avec les champs en cause', async ({ request }) => {
    const response = await request.post('/api/contact', {
      data: { ...MESSAGE, email: 'awa', message: '' },
      headers: visitor(),
    })

    expect(response.status()).toBe(400)
    expect(await response.json()).toEqual({
      error: 'Champs invalides',
      fields: { email: 'invalid', message: 'required' },
    })
  })

  test('refuse un formulaire classique, un JSON cassé et un corps trop gros', async ({
    request,
  }) => {
    const headers = visitor()
    const json = { ...headers, 'Content-Type': 'application/json' }

    const classic = await request.post('/api/contact', { form: MESSAGE, headers })
    const broken = await request.post('/api/contact', { data: Buffer.from('{'), headers: json })
    const huge = await request.post('/api/contact', {
      data: { ...MESSAGE, message: 'a'.repeat(11_000) },
      headers,
    })

    expect(classic.status()).toBe(400)
    expect(broken.status()).toBe(400)
    expect(huge.status()).toBe(413)
  })

  test('429 au sixième message, sans bloquer les autres visiteurs ni compter le piège', async ({
    request,
  }) => {
    const headers = visitor()
    const post = (data: object) => request.post('/api/contact', { data, headers })

    for (let i = 0; i < 6; i++) {
      expect((await post({ ...MESSAGE, website: 'https://example.com' })).status()).toBe(204)
    }
    for (let i = 0; i < 5; i++) expect((await post(MESSAGE)).status()).toBe(204)
    expect((await post(MESSAGE)).status()).toBe(429)

    const other = await request.post('/api/contact', { data: MESSAGE, headers: visitor() })
    expect(other.status()).toBe(204)
  })
})

test.describe('formulaire', () => {
  test('envoie le message, le confirme et vide les champs', async ({ page }) => {
    const mismatches = collectMismatches(page)
    await page.setExtraHTTPHeaders(visitor())
    await page.goto('/')
    await hydrated(page)
    const { submit, status, name, message } = form(page)

    await fill(page)
    const [request] = await Promise.all([page.waitForRequest('**/api/contact'), submit.click()])

    expect(request.postDataJSON()).toEqual({ ...MESSAGE, website: '' })
    await expect(status).toHaveText('Merci\u00a0! Votre message a bien été envoyé.')
    await expect(name).toHaveValue('')
    await expect(message).toHaveValue('')
    expect(mismatches).toEqual([])
  })

  test('relie chaque erreur à son champ et place le focus sur le premier', async ({ page }) => {
    await page.goto('/')
    await hydrated(page)
    const { submit, name, email, message } = form(page)

    await email.fill('awa')
    await submit.click()

    await expect(name).toBeFocused()
    await expect(name).toHaveAccessibleDescription('Indiquez votre nom.')
    await expect(email).toHaveAccessibleDescription(/^Cette adresse est incorrecte/)
    await expect(message).toHaveAttribute('aria-invalid', 'true')

    await email.fill('awa@example.com')
    await expect(email).not.toHaveAttribute('aria-invalid')
    await expect(email).toHaveAccessibleDescription('')
    await expect(name).toHaveAttribute('aria-invalid', 'true')
  })

  for (const { status: code, text } of [
    { status: 502, text: /^Le message n’est pas parti/ },
    { status: 429, text: /^Trop de messages/ },
  ]) {
    test(`après une réponse ${code}, garde la saisie et donne l’adresse email`, async ({
      page,
    }) => {
      await page.route('**/api/contact', (route) => route.fulfill({ status: code }))
      await page.goto('/')
      await hydrated(page)
      const { submit, status, name, email, message } = form(page)

      await fill(page)
      await submit.click()

      await expect(status).toHaveText(text)
      await expect(status.getByRole('link')).toHaveAttribute('href', 'mailto:lino004@mhyad.com')
      await expect(name).toHaveValue(MESSAGE.name)
      await expect(email).toHaveValue(MESSAGE.email)
      await expect(message).toHaveValue(MESSAGE.message)
    })
  }

  test('n’envoie qu’une fois pendant l’attente', async ({ page }) => {
    let sent = 0
    let release = () => {}
    const pending = new Promise<void>((resolve) => (release = resolve))
    await page.route('**/api/contact', async (route) => {
      sent++
      await pending
      await route.fulfill({ status: 204 })
    })
    await page.goto('/')
    await hydrated(page)
    const { submit, status, name } = form(page)

    await fill(page)
    await submit.click()
    await expect(submit).toHaveText('Envoi en cours…')
    await expect(name).not.toBeEditable()
    await name.press('Enter')
    release()

    await expect(status).toHaveText(/^Merci/)
    expect(sent).toBe(1)
  })

  test('en anglais', async ({ page }) => {
    await page.goto('/en')
    await hydrated(page)

    await page.getByRole('button', { name: 'Send' }).click()

    await expect(page.getByLabel('Name', { exact: true })).toHaveAccessibleDescription(
      'Enter your name.',
    )
  })
})

test('la section copie l’adresse et mène à la carte', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.goto('/')
  await hydrated(page)

  await page.getByRole('button', { name: 'Copier l’email lino004@mhyad.com' }).click()
  await expect(page.getByText('Adresse copiée\u00a0: lino004@mhyad.com')).toBeVisible()
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('lino004@mhyad.com')

  await page.getByRole('link', { name: /^Ma carte de visite/ }).click()
  await expect(page).toHaveURL('/carte')
})

test.describe('sans JavaScript', () => {
  test.use({ javaScriptEnabled: false })

  test('l’adresse email remplace le formulaire', async ({ page }) => {
    await page.goto('/')
    const contact = page.locator('#contact')

    await expect(contact.getByRole('link', { name: 'lino004@mhyad.com' })).toBeVisible()
    await expect(contact.getByRole('textbox')).toHaveCount(0)
    await expect(contact.getByRole('button')).toHaveCount(0)
  })
})
