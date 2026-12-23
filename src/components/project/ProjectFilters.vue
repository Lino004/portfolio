<script setup lang="ts">
import { computed } from 'vue'
import useLang from '@/composables/useLang'
import useMessages from '@/composables/useMessages'
import { toProjects } from '@/router/pages'
import { PROJECT_TAGS, type ProjectTag } from '@/types/content'

interface IProps {
  /** Catégorie active ; absente : tous les projets. */
  current: ProjectTag | undefined
}

const { current } = defineProps<IProps>()

const lang = useLang()
const t = useMessages()

const links = computed(() =>
  [undefined, ...PROJECT_TAGS].map((tag) => ({
    label: tag ?? t.value.projects.all,
    to: toProjects(tag, lang.value),
    // Fixé à la main : RouterLink ignore la query et marquerait tous les filtres.
    current: tag === current ? ('true' as const) : undefined,
  })),
)
</script>

<template>
  <nav class="ln-filters" :aria-label="t.projects.filter">
    <RouterLink
      v-for="link in links"
      :key="link.label"
      class="ln-filter"
      :to="link.to"
      :aria-current="link.current"
      >{{ link.label }}</RouterLink
    >
  </nav>
</template>
