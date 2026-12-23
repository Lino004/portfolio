<script setup lang="ts">
import BaseButton from '@/components/base/BaseButton.vue'
import useLang from '@/composables/useLang'
import useMessages from '@/composables/useMessages'
import { toPage } from '@/router/pages'

const lang = useLang()
const t = useMessages()
</script>

<template>
  <div class="pf-page pf-page--center ln-container">
    <div class="pf-center-head">
      <h1 class="ln-h1">{{ t.notFound.title }}</h1>
      <p class="ln-lead ln-lead--lg">{{ t.notFound.text }}</p>
    </div>
    <BaseButton size="lg" :to="toPage('home', lang)">{{ t.notFound.back }}</BaseButton>
  </div>
</template>
