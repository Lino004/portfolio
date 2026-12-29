import { reactive, ref, watch } from 'vue'
import sendContact from '@/api/contact'
import useStats from '@/composables/useStats'
import {
  CONTACT_FIELDS,
  HONEYPOT,
  type ContactErrors,
  type ContactMessage,
  type ContactStatus,
} from '@/types/contact'
import { validateContact } from '@/utils/contact'

const useContactForm = () => {
  const stats = useStats()
  const values = reactive<ContactMessage>({ name: '', email: '', message: '' })
  const trap = ref('')
  const errors = ref<ContactErrors>({})
  const status = ref<ContactStatus>('idle')

  // Une erreur affichée s'efface dès la correction ; aucune n'apparaît pendant la saisie.
  watch(values, () => {
    const { errors: current } = validateContact(values)
    errors.value = Object.fromEntries(
      CONTACT_FIELDS.filter((field) => errors.value[field] && current[field]).map((field) => [
        field,
        current[field],
      ]),
    )
  })

  const submit = async () => {
    if (status.value === 'sending') return
    const { errors: found, valid } = validateContact(values)
    errors.value = found
    status.value = valid ? 'sending' : 'idle'
    if (!valid) return

    const result = await sendContact({ ...values, [HONEYPOT]: trap.value })
    if (result.status === 'invalid') {
      errors.value = result.errors
      status.value = 'idle'
      return
    }
    status.value = result.status
    if (result.status !== 'sent') return
    Object.assign(values, { name: '', email: '', message: '' })
    stats.event('contact/message-envoye')
  }

  return { values, trap, errors, status, submit }
}

export default useContactForm
