import type { ContactMessage } from '@/types/contact'

export type MailEnv = Record<string, string | undefined>
export type SendMail = (message: ContactMessage) => Promise<void>

/** Développement, CI et génération des médias : rien ne part. */
const createConsoleMailer =
  (): SendMail =>
  async ({ message }) => {
    console.log(`[contact] envoi simulé, message de ${message.length} caractères`)
  }

const createMailer = (env: MailEnv): SendMail => {
  if (env.MAIL_TRANSPORT === 'console') return createConsoleMailer()
  throw new Error(`MAIL_TRANSPORT inconnu : « ${env.MAIL_TRANSPORT} » (console)`)
}

export default createMailer
