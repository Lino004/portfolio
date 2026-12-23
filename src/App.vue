<script setup lang="ts">
import { provide, ref } from 'vue'
import AppFooter from '@/components/layout/AppFooter.vue'
import AppHeader from '@/components/layout/AppHeader.vue'
import useMessages from '@/composables/useMessages'
import { ACTIVE_SECTION_KEY, type SectionName } from '@/types/router'

const t = useMessages()

provide(ACTIVE_SECTION_KEY, ref<SectionName>())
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
