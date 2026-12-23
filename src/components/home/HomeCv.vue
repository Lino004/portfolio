<script setup lang="ts">
import BaseButton from '@/components/base/BaseButton.vue'
import BaseChip from '@/components/base/BaseChip.vue'
import SectionHeading from '@/components/base/SectionHeading.vue'
import DecoDisc from '@/components/deco/DecoDisc.vue'
import DecoDots from '@/components/deco/DecoDots.vue'
import CvThumb from '@/components/home/CvThumb.vue'
import useLang from '@/composables/useLang'
import useMessages from '@/composables/useMessages'
import { toPage } from '@/router/pages'
import type { HomeContent } from '@/types/content'

interface IProps {
  index: number
  cvs: HomeContent['cvs']
}

const { index, cvs } = defineProps<IProps>()

const TILTS = [
  'rotate(-5deg) translateY(8px)',
  'rotate(0deg) translateY(-6px)',
  'rotate(5deg) translateY(8px)',
]

const lang = useLang()
const t = useMessages()
</script>

<template>
  <section class="pf-section pf-section--cv ln-container" aria-labelledby="cv-title">
    <div class="ln-band ln-band--rounded pf-cvband">
      <DecoDots style="left: 24px; bottom: 24px; opacity: 0.4" />
      <DecoDisc size="120px" stripe="rgba(var(--fg-rgb), 0.45)" style="right: -36px; top: -36px" />
      <div class="pf-cvband__copy">
        <SectionHeading
          inline
          :index="index"
          :label="t.nav.cv"
          :title="t.home.sections.cv"
          title-id="cv-title"
        />
        <p class="ln-lead" style="max-width: 520px">{{ t.home.intros.cv }}</p>
        <ul class="ln-chip-list">
          <BaseChip
            v-for="feature in t.home.cvFeatures"
            :key="feature"
            as="li"
            variant="on-accent"
            dot
            >{{ feature }}</BaseChip
          >
        </ul>
        <BaseButton
          size="lg"
          variant="inverse"
          glyph="↗"
          :to="toPage('cv', lang)"
          style="margin-top: 4px"
          >{{ t.home.fullCv }}</BaseButton
        >
      </div>
      <ul class="ln-cvthumbs">
        <li v-for="(cv, i) in cvs" :key="cv.profile">
          <CvThumb v-bind="cv" :style="{ '--tilt': TILTS[i] }" />
        </li>
      </ul>
    </div>
  </section>
</template>
