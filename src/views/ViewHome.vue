<script setup lang="ts">
import BaseButton from '@/components/base/BaseButton.vue'
import SectionHeading from '@/components/base/SectionHeading.vue'
import DecoDisc from '@/components/deco/DecoDisc.vue'
import DecoSparkle from '@/components/deco/DecoSparkle.vue'
import useLang from '@/composables/useLang'
import useMessages from '@/composables/useMessages'
import { SECTION_IDS, toPage, toSection } from '@/router/pages'
import type { SectionName } from '@/types/router'

const SECTIONS: SectionName[] = ['about', 'stack', 'projects', 'experience', 'cv', 'contact']

const lang = useLang()
const t = useMessages()
</script>

<template>
  <section class="pf-hero ln-container" aria-labelledby="hero-title">
    <DecoSparkle twinkle style="left: clamp(4px, 2vw, 20px); top: 40px" />
    <DecoDisc float style="left: -40px; bottom: 30px" />
    <div class="pf-hero__copy">
      <h1 id="hero-title" class="pf-hero__title">
        {{ t.home.title }}<span>Vue.js · Node.js · .NET</span>
      </h1>
      <div class="pf-actions">
        <BaseButton size="lg" glyph="↗" :to="toSection('projects', lang)">{{
          t.home.seeProjects
        }}</BaseButton>
        <BaseButton size="lg" variant="outline" glyph="↗" :to="toPage('cv', lang)">{{
          t.home.seeCv
        }}</BaseButton>
      </div>
    </div>
  </section>

  <section
    v-for="(section, index) in SECTIONS"
    :id="SECTION_IDS[section][lang]"
    :key="section"
    class="pf-section ln-container"
    :aria-labelledby="`${section}-title`"
  >
    <SectionHeading
      :index="index + 1"
      :label="t.nav[section]"
      :title="t.home.sections[section]"
      :title-id="`${section}-title`"
    />
  </section>
</template>
