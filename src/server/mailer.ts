import type { ContactMessage } from '@/types/contact'

export type MailEnv = Record<string, string | undefined>
export type SendMail = (message: ContactMessage) => Promise<void>

interface IOptions {
  fetch?: typeof globalThis.fetch
  timeoutMs?: number
}

const RESEND_URL = 'https://api.resend.com/emails'
const REQUIRED = ['RESEND_API_KEY', 'CONTACT_FROM', 'CONTACT_TO'] as const

const createResendMailer = (
  env: MailEnv,
  { fetch = globalThis.fetch, timeoutMs = 5000 }: IOptions,
): SendMail => {
  const missing = REQUIRED.filter((name) => !env[name])
  if (missing.length > 0) {
    throw new Error(`MAIL_TRANSPORT=resend : variables absentes : ${missing.join(', ')}`)
  }

  return async ({ name, email, message }) => {
    const response = await fetch(RESEND_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: env.CONTACT_FROM,
        to: env.CONTACT_TO,
        reply_to: email,
        subject: `Contact depuis mhyad.com - ${name}`,
        text: `Nom : ${name}\nEmail : ${email}\n\n${message}`,
      }),
      signal: AbortSignal.timeout(timeoutMs),
    })
    // Le corps de la réponse peut citer le message : seul le statut va dans les logs.
    await response.body?.cancel()
    if (!response.ok) throw new Error(`Resend a répondu ${response.status}`)
  }
}

/** Développement, CI et génération des médias : rien ne part. */
const createConsoleMailer =
  (): SendMail =>
  async ({ message }) => {
    console.log(`[contact] envoi simulé, message de ${message.length} caractères`)
  }

const createMailer = (env: MailEnv, options: IOptions = {}): SendMail => {
  if (env.MAIL_TRANSPORT === 'resend') return createResendMailer(env, options)
  if (env.MAIL_TRANSPORT === 'console') return createConsoleMailer()
  throw new Error(`MAIL_TRANSPORT inconnu : « ${env.MAIL_TRANSPORT} » (resend ou console)`)
}

export default createMailer
