<script setup lang="ts">
import { onMounted, ref } from 'vue'
import CardBack from '@/components/card/CardBack.vue'
import CardFront from '@/components/card/CardFront.vue'
import useFlipCard from '@/composables/useFlipCard'
import type { CardContent } from '@/types/content'

const { identity, qr } = defineProps<CardContent>()

/** Verso visible. */
const flipped = defineModel<boolean>('flipped', { required: true })

const { style, dragging, following, listeners } = useFlipCard(flipped)

/** Le serveur laisse les deux faces accessibles : sans JavaScript, elles s'affichent l'une sous l'autre. */
const mounted = ref(false)

onMounted(() => {
  mounted.value = true
})
</script>

<template>
  <div class="ln-bcard" :class="{ 'ln-bcard--dragging': dragging }" v-on="listeners">
    <div class="ln-bcard__shadow" aria-hidden="true"></div>
    <div
      class="ln-bcard__inner"
      :class="{ 'ln-bcard__inner--following': following }"
      :style="style"
    >
      <CardFront :identity="identity" :inert="(mounted && flipped) || undefined" />
      <CardBack :identity="identity" :qr="qr" :inert="(mounted && !flipped) || undefined" />
    </div>
  </div>
</template>
