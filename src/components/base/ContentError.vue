<script setup lang="ts">
import BaseButton from '@/components/base/BaseButton.vue'
import useMessages from '@/composables/useMessages'

interface IEvent {
  retry: []
}

const emit = defineEmits<IEvent>()

const t = useMessages()
</script>

<template>
  <div class="pf-page pf-page--center ln-container" role="alert">
    <p class="ln-lead ln-lead--lg">{{ t.error.text }}</p>
    <BaseButton @click="emit('retry')">{{ t.error.retry }}</BaseButton>
  </div>
</template>
