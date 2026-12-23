<script setup lang="ts">
import BaseButton from '@/components/base/BaseButton.vue'
import WordMark from '@/components/base/WordMark.vue'
import DecoDisc from '@/components/deco/DecoDisc.vue'
import DecoSparkle from '@/components/deco/DecoSparkle.vue'
import CodeCard from '@/components/home/CodeCard.vue'
import RingBadge from '@/components/home/RingBadge.vue'
import useLang from '@/composables/useLang'
import useMessages from '@/composables/useMessages'
import { toPage, toSection } from '@/router/pages'
import type { Identity } from '@/types/content'

interface IProps {
  identity: Identity
  pitch: string
  years: string
}

const { identity, pitch, years } = defineProps<IProps>()

const lang = useLang()
const t = useMessages()
</script>

<template>
  <section class="pf-hero ln-container" data-section="" aria-labelledby="hero-title">
    <DecoSparkle twinkle style="left: clamp(4px, 2vw, 20px); top: 40px" />
    <DecoDisc float style="left: -40px; bottom: 30px" />
    <DecoSparkle size="10px" style="left: 46%; bottom: 60px; opacity: 0.7" />
    <div class="pf-hero__copy">
      <div class="pf-hero__mark" aria-hidden="true">
        <span class="pf-hero__slashes">/ / /</span>
        <span class="pf-hero__hello">{{ t.home.hello }}</span>
        <WordMark size="hero" />
      </div>
      <h1 id="hero-title" class="pf-hero__title">
        {{ t.home.iam }} {{ identity.name }}, {{ identity.role }}<span>{{ identity.techs }}</span>
      </h1>
      <p class="pf-hero__pitch">{{ pitch }}</p>
      <div class="pf-actions">
        <BaseButton size="lg" glyph="↗" :to="toSection('projects', lang)">{{
          t.home.seeProjects
        }}</BaseButton>
        <BaseButton size="lg" variant="outline" glyph="↗" :to="toPage('cv', lang)">{{
          t.home.seeCv
        }}</BaseButton>
      </div>
    </div>
    <div class="ln-portrait">
      <div class="ln-portrait__orbit" aria-hidden="true">
        <svg viewBox="0 0 520 520" width="100%" height="100%" style="overflow: visible">
          <path d="M40 300 C 10 140, 160 10, 330 30 S 540 170, 500 330" />
          <path d="M110 500 C 220 470, 300 520, 420 470" />
        </svg>
      </div>
      <DecoSparkle size="28px" delay="1.2s" twinkle style="left: -34px; top: -30px" />
      <DecoSparkle size="16px" style="right: -26px; bottom: 60px" />
      <CodeCard />
      <RingBadge :ring="t.home.ring" :value="years" :label="t.home.years" />
    </div>
  </section>
</template>
