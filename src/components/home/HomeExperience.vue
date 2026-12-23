<script setup lang="ts">
import BaseChip from '@/components/base/BaseChip.vue'
import SectionHeading from '@/components/base/SectionHeading.vue'
import useMessages from '@/composables/useMessages'
import type { Experience } from '@/types/content'

interface IProps {
  index: number
  experiences: Experience[]
}

const { index, experiences } = defineProps<IProps>()

const t = useMessages()
</script>

<template>
  <section class="pf-section ln-container pf-col pf-col--40" aria-labelledby="experience-title">
    <SectionHeading
      :index="index"
      :label="t.nav.experience"
      :title="t.home.sections.experience"
      title-id="experience-title"
      >{{ t.home.intros.experience }}</SectionHeading
    >
    <ol class="pf-tl" aria-labelledby="experience-title">
      <li
        v-for="{ id, company, role, period, current, summary } in experiences"
        :key="id"
        class="pf-tl__item"
        :class="{ 'pf-tl__item--now': current }"
      >
        <span class="pf-tl__dot" aria-hidden="true"></span>
        <article class="pf-tl__card">
          <div class="pf-tl__meta">
            <span class="pf-tl__period">{{ period }}</span>
            <BaseChip v-if="current" variant="success">{{ t.home.current }}</BaseChip>
          </div>
          <h3 class="pf-tl__company">{{ company }}</h3>
          <p class="pf-tl__role">{{ role }}</p>
          <p class="pf-tl__desc">{{ summary }}</p>
        </article>
      </li>
    </ol>
  </section>
</template>
