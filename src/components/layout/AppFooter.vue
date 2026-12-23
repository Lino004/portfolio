<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import WordMark from '@/components/base/WordMark.vue'
import DecoDots from '@/components/deco/DecoDots.vue'
import useMessages from '@/composables/useMessages'

const route = useRoute()
const t = useMessages()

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
        >© Mouhayad · mhyad.com<template v-if="isHome"> · {{ t.footer.role }}</template></span
      >
    </div>
  </footer>
</template>
