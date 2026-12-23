// @vitest-environment node
import { afterEach, describe, expect, it, vi } from 'vitest'
import sendContact from '@/api/contact'
import { createContactHandler } from '@/server/contact'
import createMailer, { type SendMail } from '@/server/mailer'
import createRateLimit from '@/server/rate-limit'
import { CONTACT_LIMITS } from '@/types/contact'
import { validateContact } from '@/utils/contact'

const MESSAGE = { name: 'Awa', email: 'awa@example.com', message: 'Bonjour,\nun poste en remote.' }
const RESEND_ENV = {
  MAIL_TRANSPORT: 'resend',
  RESEND_API_KEY: 'cle-de-test',
  CONTACT_FROM: 'site@example.com',
  CONTACT_TO: 'moi@example.com',
}

afterEach(() => {
  vi.restoreAllMocks()
})

describe('validation', () => {
  it('accepte un message, débarrassé des espaces autour', () => {
    const result = validateContact({ ...MESSAGE, name: '  Awa ', autre: 'ignoré' })

    expect(result).toEqual({ message: MESSAGE, errors: {}, valid: true })
  })

  it.each([undefined, null, 'texte', [], { name: 3, email: {}, message: '   ' }])(
    'signale tous les champs absents : %j',
    (input) => {
      const { errors, valid } = validateContact(input)

      expect(valid).toBe(false)
      expect(errors).toEqual({ name: 'required', email: 'required', message: 'required' })
    },
  )

  it('refuse les sauts de ligne dans le nom et l’email', () => {
    const { errors } = validateContact({
      ...MESSAGE,
      name: 'Awa\r\nBcc: autre@example.com',
      email: 'awa@example.com\nautre@example.com',
    })

    expect(errors).toEqual({ name: 'invalid', email: 'invalid' })
  })

  it.each(['awa', 'awa@example', 'a b@example.com', 'a@example.com,b@example.com', '<a@b.co>'])(
    'refuse l’adresse « %s »',
    (email) => {
      expect(validateContact({ ...MESSAGE, email }).errors).toEqual({ email: 'invalid' })
    },
  )

  it('accepte la longueur maximale, pas un caractère de plus', () => {
    const message = 'é'.repeat(CONTACT_LIMITS.message)

    expect(validateContact({ ...MESSAGE, message }).valid).toBe(true)
    expect(validateContact({ ...MESSAGE, message: `${message}é` }).errors).toEqual({
      message: 'tooLong',
    })
  })

  it('garde les limites sous les 10 Ko acceptés par la route', () => {
    const longest = Object.fromEntries(
      Object.entries(CONTACT_LIMITS).map(([field, limit]) => [field, '€'.repeat(limit)]),
    )

    expect(Buffer.byteLength(JSON.stringify(longest))).toBeLessThan(10 * 1024)
  })
})

describe('réponse du serveur', () => {
  const setup = ({ send = vi.fn<SendMail>(async () => {}), allowed = true } = {}) => ({
    send,
    contact: createContactHandler({ send, allow: () => allowed }),
  })

  it('204 quand le message est parti', async () => {
    const { contact, send } = setup()

    expect(await contact(MESSAGE, '')).toEqual({ status: 204 })
    expect(send).toHaveBeenCalledExactlyOnceWith(MESSAGE)
  })

  it('400 avec les champs en cause, sans envoi', async () => {
    const { contact, send } = setup()

    expect(await contact({ ...MESSAGE, email: 'awa' }, '')).toEqual({
      status: 400,
      fields: { email: 'invalid' },
    })
    expect(send).not.toHaveBeenCalled()
  })

  it('204 sans envoi quand le champ piège est rempli', async () => {
    const { contact, send } = setup()

    expect(await contact({ ...MESSAGE, website: 'https://example.com' }, '')).toEqual({
      status: 204,
    })
    expect(send).not.toHaveBeenCalled()
  })

  it('429 au-delà de la limite, sans envoi', async () => {
    const { contact, send } = setup({ allowed: false })

    expect(await contact(MESSAGE, '')).toEqual({ status: 429 })
    expect(send).not.toHaveBeenCalled()
  })

  it('502 quand l’envoi échoue, sans écrire le message dans les logs', async () => {
    const log = vi.spyOn(console, 'error').mockImplementation(() => {})
    const { contact } = setup({
      send: vi.fn<SendMail>(async () => Promise.reject(new Error('panne'))),
    })

    expect(await contact(MESSAGE, '')).toEqual({ status: 502 })
    expect(log.mock.calls.flat().join(' ')).toBe('[contact] envoi impossible : panne')
  })
})

describe('envoi', () => {
  it('appelle Resend, avec la réponse adressée au visiteur', async () => {
    const fetch = vi.fn<typeof globalThis.fetch>(async () => Response.json({ id: '1' }))

    await createMailer(RESEND_ENV, { fetch })(MESSAGE)

    const [url, init] = fetch.mock.calls[0] ?? []
    expect(url).toBe('https://api.resend.com/emails')
    expect(init?.headers).toMatchObject({ Authorization: 'Bearer cle-de-test' })
    expect(JSON.parse(String(init?.body))).toEqual({
      from: 'site@example.com',
      to: 'moi@example.com',
      reply_to: 'awa@example.com',
      subject: 'Contact depuis mhyad.com - Awa',
      text: 'Nom : Awa\nEmail : awa@example.com\n\nBonjour,\nun poste en remote.',
    })
  })

  it('échoue si Resend refuse ou ne répond pas à temps', async () => {
    const refused = createMailer(RESEND_ENV, {
      fetch: async () => Response.json({ message: 'refus' }, { status: 422 }),
    })
    const silent = createMailer(RESEND_ENV, {
      timeoutMs: 10,
      fetch: (_url, init) =>
        new Promise((_resolve, reject) => {
          init?.signal?.addEventListener('abort', () => reject(init.signal?.reason))
        }),
    })

    await expect(refused(MESSAGE)).rejects.toThrow('Resend a répondu 422')
    await expect(silent(MESSAGE)).rejects.toThrow(/timeout/i)
  })

  it('refuse de démarrer sans configuration complète', () => {
    expect(() => createMailer({ ...RESEND_ENV, RESEND_API_KEY: '' })).toThrow('RESEND_API_KEY')
    expect(() => createMailer({ MAIL_TRANSPORT: 'smtp' })).toThrow('MAIL_TRANSPORT inconnu')
  })

  it('simule l’envoi sans écrire le message dans les logs', async () => {
    const log = vi.spyOn(console, 'log').mockImplementation(() => {})

    await createMailer({ MAIL_TRANSPORT: 'console' })(MESSAGE)

    expect(log.mock.calls.flat().join(' ')).not.toMatch(/Awa|awa@|remote/)
  })
})

describe('limitation de débit', () => {
  it('laisse passer cinq messages par heure et par visiteur', () => {
    let time = 0
    const allow = createRateLimit({ max: 5, windowMs: 1000, now: () => time })
    const attempt = (ip: string, count: number) => Array.from({ length: count }, () => allow(ip))

    expect(attempt('203.0.113.1', 6)).toEqual([true, true, true, true, true, false])
    expect(allow('203.0.113.2')).toBe(true)
    time = 1000
    expect(allow('203.0.113.1')).toBe(true)
  })

  it('compte un réseau IPv6 /64 comme un seul visiteur', () => {
    const allow = createRateLimit({ max: 1, windowMs: 1000 })

    expect(allow('2001:db8::1')).toBe(true)
    expect(allow('2001:DB8:0:0:ffff::2')).toBe(false)
    expect(allow('2001:db8:0:1::1')).toBe(true)
    expect(allow('::ffff:203.0.113.1')).toBe(true)
    expect(allow('203.0.113.1')).toBe(false)
  })
})

describe('client', () => {
  const payload = { ...MESSAGE, website: '' }
  const reply = (body: BodyInit | null, status: number) => ({
    fetch: async () => new Response(body, { status }),
  })

  it('traduit chaque réponse du serveur', async () => {
    expect(await sendContact(payload, reply(null, 204))).toEqual({ status: 'sent' })
    expect(await sendContact(payload, reply(null, 429))).toEqual({ status: 'limited' })
    expect(await sendContact(payload, reply(null, 502))).toEqual({ status: 'failed' })
    expect(await sendContact(payload, reply('{"fields":{"email":"invalid"}}', 400))).toEqual({
      status: 'invalid',
      errors: { email: 'invalid' },
    })
  })

  it('traite une panne réseau ou une réponse illisible comme un échec', async () => {
    const offline = { fetch: async () => Promise.reject(new TypeError('hors ligne')) }

    expect(await sendContact(payload, offline)).toEqual({ status: 'failed' })
    expect(await sendContact(payload, reply('<html>', 400))).toEqual({ status: 'failed' })
  })
})
