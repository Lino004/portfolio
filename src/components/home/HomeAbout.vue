<script setup lang="ts">
import BaseButton from '@/components/base/BaseButton.vue'
import SectionHeading from '@/components/base/SectionHeading.vue'
import useLang from '@/composables/useLang'
import useMessages from '@/composables/useMessages'
import { toSection } from '@/router/pages'
import type { Stat } from '@/types/content'

interface IProps {
  index: number
  paragraphs: string[]
  stats: Stat[]
}

const { index, paragraphs, stats } = defineProps<IProps>()

const lang = useLang()
const t = useMessages()
</script>

<template>
  <section class="pf-section pf-split ln-container" aria-labelledby="about-title">
    <div class="pf-col">
      <SectionHeading
        inline
        :index="index"
        :label="t.nav.about"
        :title="t.home.sections.about"
        title-id="about-title"
      />
      <p v-for="paragraph in paragraphs" :key="paragraph" class="pf-p">{{ paragraph }}</p>
      <BaseButton class="pf-self-start" glyph="↗" :to="toSection('contact', lang)">{{
        t.home.contactMe
      }}</BaseButton>
    </div>
    <div class="pf-stats-wrap">
      <div class="pf-dash pf-dash--a" aria-hidden="true"></div>
      <div class="pf-dash pf-dash--b" aria-hidden="true"></div>
      <ul class="ln-stats ln-stats--stagger">
        <li v-for="{ value, label } in stats" :key="value" class="ln-stat">
          <span class="ln-stat__value">{{ value }}</span>
          <span class="ln-stat__label">{{ label }}</span>
        </li>
      </ul>
    </div>
  </section>
</template>
