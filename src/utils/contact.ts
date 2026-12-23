import {
  CONTACT_FIELDS,
  CONTACT_LIMITS,
  type ContactErrors,
  type ContactField,
  type ContactFieldError,
  type ContactMessage,
} from '@/types/contact'

// Volontairement souple : seule la réponse prouve qu'une adresse existe.
const EMAIL = /^[^\s@<>()[\],;:"\\]+@[^\s@<>()[\],;:"\\]+\.[^\s@<>()[\],;:"\\]+$/
// Saut de ligne compris : le nom et l'email finissent dans les en-têtes du message.
const CONTROL = /\p{Cc}/u

const readField = (input: unknown, field: ContactField): string => {
  const value =
    typeof input === 'object' && input !== null
      ? (input as Record<string, unknown>)[field]
      : undefined
  return typeof value === 'string' ? value.trim() : ''
}

const checkField = (field: ContactField, value: string): ContactFieldError | undefined => {
  if (!value) return 'required'
  if (value.length > CONTACT_LIMITS[field]) return 'tooLong'
  if (field !== 'message' && CONTROL.test(value)) return 'invalid'
  if (field === 'email' && !EMAIL.test(value)) return 'invalid'
  return undefined
}

/** Règles communes au formulaire et au serveur. */
export const validateContact = (input: unknown) => {
  const message: ContactMessage = { name: '', email: '', message: '' }
  const errors: ContactErrors = {}
  for (const field of CONTACT_FIELDS) {
    message[field] = readField(input, field)
    const error = checkField(field, message[field])
    if (error) errors[field] = error
  }
  return { message, errors, valid: Object.keys(errors).length === 0 }
}
