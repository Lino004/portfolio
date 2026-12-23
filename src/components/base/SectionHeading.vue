<script setup lang="ts">
interface IProps {
  /** Rang affiché devant le nom de la section. */
  index: number
  label: string
  title: string
  /** Id du titre, pour l'aria-labelledby de la section. */
  titleId: string
  /** Sans enveloppe propre, dans une colonne existante. */
  inline?: boolean
}

const { index, label, title, titleId, inline = false } = defineProps<IProps>()
</script>

<template>
  <div class="ln-heading" :class="{ 'ln-heading--inline': inline }">
    <p class="ln-eyebrow">{{ String(index).padStart(2, '0') }} - {{ label }}</p>
    <h2 :id="titleId" class="ln-h2">{{ title }}</h2>
    <p v-if="$slots.default" class="ln-lead"><slot /></p>
  </div>
</template>
