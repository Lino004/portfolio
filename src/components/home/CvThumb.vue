<script setup lang="ts">
import useLang from '@/composables/useLang'
import useMessages from '@/composables/useMessages'
import { toCv } from '@/router/pages'
import type { CvProfile } from '@/types/content'

interface IProps {
  profile: CvProfile
  name: string
  description: string
}
/** Trait simulant une ligne du CV. */
interface Bar {
  kind?: 'ink' | 'gold' | 'acc' | 'fat'
  width?: string
  height?: string
  top?: string
}

const { profile, name, description } = defineProps<IProps>()

const HEAD: Bar[] = [
  { kind: 'ink', width: '85%', height: '4px' },
  { kind: 'gold', width: '60%' },
]
const ASIDE: Bar[] = [
  { kind: 'acc', width: '70%' },
  { kind: 'fat' },
  { kind: 'fat', width: '80%' },
  { kind: 'fat', width: '90%' },
  { kind: 'acc', width: '60%', top: '4px' },
  { kind: 'fat', width: '75%' },
]
const MAIN: Bar[] = [
  { kind: 'ink', width: '65%' },
  {},
  { width: '85%' },
  { width: '92%' },
  { kind: 'ink', width: '55%', top: '4px' },
  {},
  { width: '78%' },
  { width: '88%' },
  { kind: 'ink', width: '60%', top: '4px' },
  { width: '82%' },
]

const lang = useLang()
const t = useMessages()

const barAttrs = ({ kind, width, height, top }: Bar) => ({
  class: ['ln-cvthumb__bar', kind && `ln-cvthumb__bar--${kind}`],
  style: { width, height, marginTop: top },
})
</script>

<template>
  <RouterLink class="ln-cvthumb" :to="toCv(profile, lang)">
    <span class="ln-cvthumb__head" aria-hidden="true">
      <span class="ln-cvthumb__avatar"></span>
      <span class="ln-cvthumb__lines">
        <span v-for="(bar, i) in HEAD" :key="i" v-bind="barAttrs(bar)"></span>
      </span>
    </span>
    <span class="ln-cvthumb__title">{{ name }}</span>
    <span class="ln-cvthumb__desc">{{ description }}</span>
    <span class="ln-cvthumb__body" aria-hidden="true">
      <span class="ln-cvthumb__aside">
        <span v-for="(bar, i) in ASIDE" :key="i" v-bind="barAttrs(bar)"></span>
      </span>
      <span class="ln-cvthumb__main">
        <span v-for="(bar, i) in MAIN" :key="i" v-bind="barAttrs(bar)"></span>
      </span>
    </span>
    <span class="ln-cvthumb__cta" aria-hidden="true">{{ t.home.openCv }} →</span>
  </RouterLink>
</template>
