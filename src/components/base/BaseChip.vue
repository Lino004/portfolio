<script setup lang="ts">
import type { ChipVariant } from '@/types/ui'

interface IProps {
  as?: 'span' | 'li'
  variant?: ChipVariant
  small?: boolean
  dot?: boolean
}

const { as = 'span', variant, small = false, dot = false } = defineProps<IProps>()
</script>

<template>
  <component
    :is="as"
    class="ln-chip"
    :class="[variant && `ln-chip--${variant}`, { 'ln-chip--sm': small }]"
  >
    <span v-if="dot" class="ln-chip__dot" aria-hidden="true"></span>
    <slot />
  </component>
</template>
