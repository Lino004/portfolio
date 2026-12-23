<script setup lang="ts">
interface IProps {
  width?: string
  height?: string
  /** Couleur CSS des points ; par défaut, bleu nuit. */
  dot?: string
}

const { width = '110px', height = '60px', dot } = defineProps<IProps>()
</script>

<template>
  <div
    class="ln-deco ln-dot-grid"
    :style="{ width, height, '--dot': dot }"
    aria-hidden="true"
  ></div>
</template>
