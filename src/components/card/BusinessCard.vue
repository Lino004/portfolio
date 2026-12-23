<script setup lang="ts">
import CardBack from '@/components/card/CardBack.vue'
import CardFront from '@/components/card/CardFront.vue'
import type { CardContent } from '@/types/content'

const { identity, qr } = defineProps<CardContent>()
</script>

<template>
  <div class="ln-bcard">
    <div class="ln-bcard__shadow" aria-hidden="true"></div>
    <div class="ln-bcard__inner">
      <CardFront :identity="identity" />
      <CardBack :identity="identity" :qr="qr" />
    </div>
  </div>
</template>
