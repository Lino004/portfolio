<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import useMessages from '@/composables/useMessages'
import { toPage } from '@/router/pages'
import { LANGS, type Lang } from '@/types/i18n'

const LABELS: Record<Lang, string> = { fr: 'Français', en: 'English' }

const route = useRoute()
const t = useMessages()

// Sans équivalent traduit, la page 404 renvoie à l'accueil de l'autre langue.
// Le hash est laissé de côté : le serveur ne le reçoit pas, le HTML différerait à l'hydratation.
const links = computed(() => {
  const { page, lang: current } = route.meta
  const known = page !== 'notFound'

  return LANGS.map((lang) => ({
    lang,
    to: known
      ? { ...toPage(page, lang), params: route.params, query: route.query }
      : toPage('home', lang),
    current: lang === current ? ('true' as const) : undefined,
  }))
})
</script>

<template>
  <div class="ln-segmented" role="group" :aria-label="t.header.language">
    <RouterLink
      v-for="{ lang, to, current } in links"
      :key="lang"
      class="ln-segmented__opt"
      :to="to"
      :lang="lang"
      :hreflang="lang"
      :aria-current="current"
      :aria-label="`${lang.toUpperCase()} - ${LABELS[lang]}`"
      >{{ lang.toUpperCase() }}</RouterLink
    >
  </div>
</template>
