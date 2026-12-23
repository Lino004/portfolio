<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, type RouteLocationRaw } from 'vue-router'
import type { ButtonSize, ButtonVariant } from '@/types/ui'

interface IProps {
  variant?: ButtonVariant
  size?: ButtonSize
  /** Route interne : rend un RouterLink. */
  to?: RouteLocationRaw
  /** Adresse externe ou fichier : rend un <a>. */
  href?: string
  /** Signe décoratif après le libellé. */
  glyph?: string
}

const { variant = 'primary', size = 'md', to, href, glyph } = defineProps<IProps>()

const tag = computed(() => (to ? RouterLink : href ? 'a' : 'button'))
const tagProps = computed(() => {
  // Un bouton n'est pas un repère de navigation : pas d'aria-current posé par RouterLink.
  if (to) return { to, 'aria-current': undefined }
  if (!href) return { type: 'button' }
  return /^https?:/.test(href) ? { href, target: '_blank', rel: 'noopener' } : { href }
})
</script>

<template>
  <component
    :is="tag"
    class="ln-btn"
    :class="[`ln-btn--${variant}`, size !== 'md' && `ln-btn--${size}`]"
    v-bind="tagProps"
  >
    <slot />
    <span v-if="glyph" class="ln-btn__glyph" aria-hidden="true">{{ glyph }}</span>
  </component>
</template>
