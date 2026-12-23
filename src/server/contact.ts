import createMailer, { type MailEnv, type SendMail } from '@/server/mailer'
import type { ContactErrors } from '@/types/contact'
import { validateContact } from '@/utils/contact'

interface IOptions {
  send: SendMail
}
interface IReply {
  status: 204 | 400 | 502
  fields?: ContactErrors
}

export const createContactHandler =
  ({ send }: IOptions) =>
  async (body: unknown): Promise<IReply> => {
    const { message, errors, valid } = validateContact(body)
    if (!valid) return { status: 400, fields: errors }

    try {
      await send(message)
      return { status: 204 }
    } catch (error) {
      // Jamais le message ni l'adresse du visiteur dans les logs.
      console.error('[contact] envoi impossible :', error instanceof Error ? error.message : error)
      return { status: 502 }
    }
  }

export const createContact = (env: MailEnv) =>
  createContactHandler({
    send: createMailer(env),
  })
