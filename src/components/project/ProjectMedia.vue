<script setup lang="ts">
import { computed } from 'vue'
import DecoDisc from '@/components/deco/DecoDisc.vue'
import DecoDots from '@/components/deco/DecoDots.vue'
import DecoSparkle from '@/components/deco/DecoSparkle.vue'
import BRANDS from '@/components/project/brands'
import type { ProjectId } from '@/types/content'

interface IProps {
  id: ProjectId
  name: string
  /** Format 16/9, au lieu de 2/1. */
  wide?: boolean
}

const { id, name, wide = false } = defineProps<IProps>()

const brand = computed(() => BRANDS[id])
</script>

<template>
  <div
    class="ln-project__media"
    :class="{ 'ln-project__media--wide': wide }"
    :style="{
      '--brand-bg': brand.background,
      '--fg-rgb': brand.dark ? '255, 255, 255' : undefined,
    }"
  >
    <template v-if="brand.dark">
      <div
        class="ln-grid-corner"
        style="width: 60%; height: 60%; background-size: 32px 32px"
        aria-hidden="true"
      ></div>
      <DecoDisc
        size="130px"
        stripe="rgba(255, 255, 255, 0.25)"
        style="right: -30px; bottom: -30px"
      />
      <DecoDots width="100px" height="50px" :dot="brand.dot" style="left: 24px; bottom: 22px" />
      <DecoSparkle size="18px" color="var(--paper)" style="right: 34px; top: 30px" />
    </template>
    <template v-else>
      <DecoDots
        width="90px"
        height="44px"
        :dot="brand.dot"
        style="left: 16px; bottom: 14px; opacity: 0.45"
      />
      <DecoDisc size="90px" :stripe="brand.dot" style="right: -24px; top: -24px; opacity: 0.3" />
    </template>
    <img
      class="ln-project__logo"
      :src="brand.logo.src"
      :width="brand.logo.size[0]"
      :height="brand.logo.size[1]"
      :alt="`Logo ${name}`"
      loading="lazy"
      decoding="async"
    />
  </div>
</template>
