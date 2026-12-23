import createMailer, { type MailEnv, type SendMail } from '@/server/mailer'
import createRateLimit from '@/server/rate-limit'
import { HONEYPOT, type ContactErrors } from '@/types/contact'
import { validateContact } from '@/utils/contact'

interface IOptions {
  send: SendMail
  allow: (ip: string) => boolean
}
interface IReply {
  status: 204 | 400 | 429 | 502
  fields?: ContactErrors
}

const isTrapped = (body: unknown) =>
  typeof body === 'object' && body !== null && HONEYPOT in body && Boolean(body[HONEYPOT])

export const createContactHandler =
  ({ send, allow }: IOptions) =>
  async (body: unknown, ip: string): Promise<IReply> => {
    // Même réponse qu'un envoi réussi : le robot n'apprend rien.
    if (isTrapped(body)) return { status: 204 }

    const { message, errors, valid } = validateContact(body)
    if (!valid) return { status: 400, fields: errors }
    if (!allow(ip)) return { status: 429 }

    try {
      await send(message)
      return { status: 204 }
    } catch (error) {
      // Jamais le message ni l'adresse du visiteur dans les logs.
      console.error('[contact] envoi impossible :', error instanceof Error ? error.message : error)
      return { status: 502 }
    }
  }

/** À créer une fois par processus : porte le compteur de la limitation de débit. */
export const createContact = (env: MailEnv) =>
  createContactHandler({
    send: createMailer(env),
    allow: createRateLimit({ max: 5, windowMs: 60 * 60 * 1000 }),
  })
