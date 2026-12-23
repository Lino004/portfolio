<script setup lang="ts">
interface IProps {
  size?: 'sm' | 'md' | 'hero'
}

const { size = 'md' } = defineProps<IProps>()
</script>

<template>
  <span class="ln-wordmark" :class="size !== 'md' && `ln-wordmark--${size}`"
    >Lin<span class="ln-wordmark__dot">·oo·</span></span
  >
</template>
