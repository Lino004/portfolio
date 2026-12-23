<script setup lang="ts">
import { provide, ref } from 'vue'
import { useRoute } from 'vue-router'
import AppToast from '@/components/base/AppToast.vue'
import AppFooter from '@/components/layout/AppFooter.vue'
import AppHeader from '@/components/layout/AppHeader.vue'
import useMessages from '@/composables/useMessages'
import { ACTIVE_SECTION_KEY, type SectionName } from '@/types/router'
import { TOAST_KEY, type Toast } from '@/types/ui'

const route = useRoute()
const t = useMessages()

provide(ACTIVE_SECTION_KEY, ref<SectionName>())
provide(TOAST_KEY, ref<Toast>())
</script>

<template>
  <RouterView v-if="route.meta.print" />
  <div v-else class="ln-page">
    <a class="ln-skip" href="#contenu">{{ t.header.skip }}</a>
    <div class="ln-grid-corner" aria-hidden="true"></div>
    <AppHeader />
    <main id="contenu" tabindex="-1">
      <RouterView />
    </main>
    <AppFooter />
    <AppToast />
  </div>
</template>
