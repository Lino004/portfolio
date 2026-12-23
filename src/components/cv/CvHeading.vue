<script setup lang="ts">
interface IProps {
  number: string
  /** Colonne principale : plus grand, numéro sur la même ligne. */
  main?: boolean
}

const { number, main = false } = defineProps<IProps>()
</script>

<template>
  <h3 class="ln-sheet__h" :class="{ 'ln-sheet__h--main': main }">
    <span class="ln-sheet__num" aria-hidden="true">{{ number }}</span
    ><slot />
  </h3>
</template>
