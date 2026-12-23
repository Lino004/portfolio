<script setup lang="ts">
import { inject, ref, watch } from 'vue'
import { TOAST_KEY } from '@/types/ui'

const DURATION = 4000

const toast = inject(TOAST_KEY, () => ref(), true)

watch(toast, (current, _previous, onCleanup) => {
  if (!current) return
  const timer = setTimeout(() => (toast.value = undefined), DURATION)
  onCleanup(() => clearTimeout(timer))
})
</script>

<template>
  <!-- La zone existe avant le message : sinon les lecteurs d'écran ne l'annoncent pas. -->
  <div role="status">
    <div v-if="toast" :key="toast.id" class="ln-toast">{{ toast.message }}</div>
  </div>
</template>
