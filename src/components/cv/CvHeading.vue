<script setup lang="ts">
interface IProps {
  tag: string
  number: string
  /** Colonne principale : plus grand, numéro sur la même ligne. */
  main?: boolean
}

const { tag, number, main = false } = defineProps<IProps>()
</script>

<template>
  <component :is="tag" class="ln-sheet__h" :class="{ 'ln-sheet__h--main': main }">
    <span class="ln-sheet__num" aria-hidden="true">{{ number }}</span
    ><slot />
  </component>
</template>
