<script setup lang="ts">
import { useQuery } from '@tanstack/vue-query'
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import WordMark from '@/components/base/WordMark.vue'
import DecoDots from '@/components/deco/DecoDots.vue'
import useContentApi from '@/composables/useContentApi'
import useMessages from '@/composables/useMessages'
import { siteOptions } from '@/queries/content'

const route = useRoute()
const t = useMessages()
const { data: site } = useQuery(siteOptions(useContentApi()))

const isHome = computed(() => route.meta.page === 'home')
</script>

<template>
  <footer class="ln-footer">
    <DecoDots
      v-if="isHome"
      width="80px"
      height="50px"
      dot="rgba(var(--fg-rgb), 0.35)"
      style="left: 18px; top: -30px"
    />
    <div class="ln-container ln-footer__bar">
      <WordMark size="sm" />
      <span
        >© {{ site?.year }} Mouhayad · mhyad.com<template v-if="isHome">
          · {{ t.footer.role }}</template
        >
        · {{ t.footer.stats }}</span
      >
    </div>
  </footer>
</template>
