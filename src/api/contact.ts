import type { ContactErrors, ContactMessage, ContactResult, HONEYPOT } from '@/types/contact'

type Payload = ContactMessage & Record<typeof HONEYPOT, string>
interface IOptions {
  fetch?: typeof globalThis.fetch
  timeoutMs?: number
}

/** Envoie le message ; ne lève jamais : une panne réseau est un échec d'envoi. */
const sendContact = async (
  payload: Payload,
  { fetch = globalThis.fetch, timeoutMs = 10_000 }: IOptions = {},
): Promise<ContactResult> => {
  try {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(timeoutMs),
    })
    if (response.ok) return { status: 'sent' }
    if (response.status === 429) return { status: 'limited' }
    if (response.status === 400) {
      const { fields } = (await response.json()) as { fields?: ContactErrors }
      if (fields) return { status: 'invalid', errors: fields }
    }
  } catch {
    // Hors ligne, délai dépassé ou réponse illisible.
  }
  return { status: 'failed' }
}

export default sendContact
