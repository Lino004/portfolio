<script setup lang="ts">
import { computed } from 'vue'
import useLang from '@/composables/useLang'
import useMessages from '@/composables/useMessages'
import { toCv } from '@/router/pages'
import { CV_PROFILES, type CvProfile } from '@/types/content'

interface IProps {
  current: CvProfile
}

const { current } = defineProps<IProps>()

const lang = useLang()
const t = useMessages()

const links = computed(() =>
  CV_PROFILES.map((profile) => ({
    profile,
    label: t.value.cv.profiles[profile],
    to: toCv(profile, lang.value),
    current: profile === current ? ('true' as const) : undefined,
  })),
)
</script>

<template>
  <nav class="ln-segmented ln-segmented--lg" :aria-label="t.cv.profile">
    <RouterLink
      v-for="link in links"
      :key="link.profile"
      class="ln-segmented__opt"
      :to="link.to"
      :aria-current="link.current"
      >{{ link.label }}</RouterLink
    >
  </nav>
</template>
