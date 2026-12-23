<script setup lang="ts">
import { computed, nextTick, useTemplateRef } from 'vue'
import BaseButton from '@/components/base/BaseButton.vue'
import useContactForm from '@/composables/useContactForm'
import useMessages from '@/composables/useMessages'
import { CONTACT_FIELDS, CONTACT_LIMITS, HONEYPOT } from '@/types/contact'

interface IProps {
  /** Adresse donnée en secours si l'envoi échoue. */
  email: string
}

const { email } = defineProps<IProps>()

const t = useMessages()
const { values, trap, errors, status, submit } = useContactForm()

const form = useTemplateRef('form')

const sending = computed(() => status.value === 'sending')
const failure = computed(() =>
  status.value === 'limited' || status.value === 'failed'
    ? t.value.contact.form[status.value]
    : undefined,
)
const fields = computed(() =>
  CONTACT_FIELDS.map((name) => {
    const error = errors.value[name]
    return {
      name,
      label: t.value.contact.form[name],
      error:
        error === 'tooLong'
          ? `${t.value.contact.form.tooLong} ${CONTACT_LIMITS[name]}`
          : error && t.value.contact.form.errors[name][error],
      attrs: {
        id: `contact-${name}`,
        name,
        required: true,
        readonly: sending.value,
        'aria-invalid': error ? true : undefined,
        'aria-describedby': error ? `contact-${name}-error` : undefined,
      },
    }
  }),
)

const send = async () => {
  await submit()
  const invalid = CONTACT_FIELDS.find((name) => errors.value[name])
  if (!invalid) return
  await nextTick()
  form.value?.querySelector<HTMLElement>(`#contact-${invalid}`)?.focus()
}
</script>

<template>
  <!-- method="dialog" : envoyé avant l'hydratation, le formulaire ne fait rien au lieu de mettre le message dans l'URL. -->
  <form ref="form" class="ln-form" method="dialog" novalidate @submit.prevent="send">
    <div v-for="field in fields" :key="field.name" class="ln-field">
      <label :for="field.attrs.id">{{ field.label }}</label>
      <textarea
        v-if="field.name === 'message'"
        v-bind="field.attrs"
        v-model="values.message"
        class="ln-input"
        rows="5"
      ></textarea>
      <input
        v-else
        v-bind="field.attrs"
        v-model="values[field.name]"
        class="ln-input"
        :type="field.name === 'email' ? 'email' : 'text'"
        :autocomplete="field.name"
      />
      <p v-if="field.error" :id="`${field.attrs.id}-error`" class="ln-field__error">
        {{ field.error }}
      </p>
    </div>
    <div class="ln-sr" aria-hidden="true">
      <input v-model="trap" :name="HONEYPOT" type="text" tabindex="-1" autocomplete="off" />
    </div>
    <BaseButton
      type="submit"
      class="pf-self-start"
      size="lg"
      :glyph="sending ? undefined : '↗'"
      :aria-disabled="sending || undefined"
      >{{ sending ? t.contact.form.sending : t.contact.form.send }}</BaseButton
    >
    <div class="ln-form__status" role="status">
      <p v-if="status === 'sent'" class="ln-notice">{{ t.contact.form.sent }}</p>
      <p v-else-if="failure" class="ln-notice ln-notice--error">
        {{ failure }} <a :href="`mailto:${email}`">{{ email }}</a>
      </p>
    </div>
    <p class="pf-form-hint">{{ t.contact.form.privacy }}</p>
  </form>
</template>
