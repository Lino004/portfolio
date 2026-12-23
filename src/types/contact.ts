/** Dans l'ordre du formulaire. */
export const CONTACT_FIELDS = ['name', 'email', 'message'] as const
export type ContactField = (typeof CONTACT_FIELDS)[number]

export type ContactMessage = Record<ContactField, string>

/** En caractères. Même en trois octets chacun, le total tient dans les 10 Ko acceptés par le serveur. */
export const CONTACT_LIMITS: Record<ContactField, number> = { name: 100, email: 254, message: 3000 }

/** Champ piège, invisible : seul un robot le remplit. */
export const HONEYPOT = 'website'

export type ContactFieldError = 'required' | 'invalid' | 'tooLong'
export type ContactErrors = Partial<Record<ContactField, ContactFieldError>>

export type ContactResult =
  { status: 'sent' | 'limited' | 'failed' } | { status: 'invalid'; errors: ContactErrors }
export type ContactStatus = 'idle' | 'sending' | 'sent' | 'limited' | 'failed'
