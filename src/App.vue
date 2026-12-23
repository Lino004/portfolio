<script setup lang="ts">
import AppFooter from '@/components/layout/AppFooter.vue'
import AppHeader from '@/components/layout/AppHeader.vue'
import useMessages from '@/composables/useMessages'

const t = useMessages()
</script>

<template>
  <div class="ln-page">
    <a class="ln-skip" href="#contenu">{{ t.header.skip }}</a>
    <div class="ln-grid-corner" aria-hidden="true"></div>
    <AppHeader />
    <main id="contenu" tabindex="-1">
      <RouterView />
    </main>
    <AppFooter />
  </div>
</template>
