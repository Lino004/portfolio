<script setup lang="ts">
interface IProps {
  size?: string
  float?: boolean
  delay?: string
  /** Couleur CSS des rayures ; par défaut, celle du thème. */
  stripe?: string
}

const { size = '80px', float = false, delay, stripe } = defineProps<IProps>()
</script>

<template>
  <div class="ln-deco" aria-hidden="true">
    <span
      class="ln-stripe-disc"
      :class="{ 'ln-stripe-disc--float': float }"
      :style="{ '--size': size, '--delay': delay, '--stripe': stripe }"
    ></span>
  </div>
</template>
