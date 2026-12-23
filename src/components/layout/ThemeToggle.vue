<script setup lang="ts">
import BaseIcon from '@/components/base/BaseIcon.vue'
import useMessages from '@/composables/useMessages'
import useTheme from '@/composables/useTheme'

const t = useMessages()
const { toggleTheme } = useTheme()

const onClick = (event: MouseEvent) => {
  if (event.currentTarget instanceof Element) void toggleTheme(event.currentTarget)
}
</script>

<template>
  <button type="button" class="ln-theme-toggle" @click="onClick">
    <span class="ln-theme-toggle__to-light">
      <BaseIcon name="sun" :size="18" />
      <span class="ln-sr">{{ t.header.toLight }}</span>
    </span>
    <span class="ln-theme-toggle__to-dark">
      <BaseIcon name="moon" :size="18" />
      <span class="ln-sr">{{ t.header.toDark }}</span>
    </span>
  </button>
</template>
