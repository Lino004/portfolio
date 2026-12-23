<script setup lang="ts">
import BaseChip from '@/components/base/BaseChip.vue'
import SectionHeading from '@/components/base/SectionHeading.vue'
import DecoDisc from '@/components/deco/DecoDisc.vue'
import DecoDots from '@/components/deco/DecoDots.vue'
import useMessages from '@/composables/useMessages'
import type { StackGroup, StackId } from '@/types/content'

interface IProps {
  index: number
  groups: StackGroup[]
}

const { index, groups } = defineProps<IProps>()

const GLYPHS: Record<StackId, { text: string; color: string }> = {
  frontend: { text: '</>', color: 'var(--signal)' },
  backend: { text: '{ }', color: 'var(--coral)' },
  data: { text: 'DB', color: 'var(--accent)' },
  devops: { text: '>_', color: 'var(--sky)' },
}

const t = useMessages()
</script>

<template>
  <section class="ln-band" aria-labelledby="stack-title">
    <DecoDots style="left: 18px; bottom: 24px; opacity: 0.5" />
    <DecoDisc size="90px" stripe="rgba(var(--fg-rgb), 0.55)" style="right: -30px; top: 30px" />
    <div class="ln-container pf-section pf-col pf-col--36">
      <SectionHeading
        :index="index"
        :label="t.nav.stack"
        :title="t.home.sections.stack"
        title-id="stack-title"
      />
      <div class="pf-grid pf-grid--240">
        <article v-for="{ id, name, items } in groups" :key="id" class="ln-stack-card">
          <div
            class="ln-stack-card__glyph"
            :style="{ '--glyph': GLYPHS[id].color }"
            aria-hidden="true"
          >
            {{ GLYPHS[id].text }}
          </div>
          <h3 class="ln-stack-card__title">{{ name }}</h3>
          <ul class="ln-chip-list">
            <BaseChip v-for="item in items" :key="item" as="li">{{ item }}</BaseChip>
          </ul>
        </article>
      </div>
    </div>
  </section>
</template>
