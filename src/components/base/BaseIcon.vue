<script setup lang="ts">
import { computed } from 'vue'
import type { IconName } from '@/types/ui'

interface IProps {
  name: IconName
  size?: number
}
type Shape = [tag: 'path' | 'circle' | 'rect' | 'ellipse', attrs: Record<string, string | number>]

const { name, size = 24 } = defineProps<IProps>()

const SHAPES: Record<IconName, Shape[]> = {
  sun: [
    ['circle', { cx: 12, cy: 12, r: 4 }],
    [
      'path',
      {
        d: 'M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4',
      },
    ],
  ],
  moon: [['path', { d: 'M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z' }]],
  menu: [['path', { d: 'M4 6.5h16M4 12h16M4 17.5h16' }]],
  close: [['path', { d: 'M6 6l12 12M18 6L6 18' }]],
  mail: [
    ['rect', { x: 2.5, y: 5, width: 19, height: 14, rx: 2 }],
    ['path', { d: 'M3 6.5l9 6.5 9-6.5' }],
  ],
  linkedin: [
    ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 3 }],
    ['path', { d: 'M8 10.5V16.5M12 16.5v-6M12 13c0-1.6 1-2.6 2.3-2.6S16.5 11.4 16.5 13v3.5' }],
    ['circle', { cx: 8, cy: 7.6, r: 0.6, fill: 'currentColor' }],
  ],
  github: [
    ['path', { d: 'M12 2.5l9.5 9.5-9.5 9.5L2.5 12z' }],
    ['circle', { cx: 9.5, cy: 8.5, r: 1.3 }],
    ['circle', { cx: 9.5, cy: 15.5, r: 1.3 }],
    ['circle', { cx: 14.5, cy: 12, r: 1.3 }],
    ['path', { d: 'M9.5 9.8v4.4M10.6 9.3l2.8 1.9' }],
  ],
  gitlab: [['path', { d: 'M12 21L3 14.2 5.3 3.5 8 11h8l2.7-7.5L21 14.2z' }]],
  globe: [
    ['circle', { cx: 12, cy: 12, r: 9 }],
    ['ellipse', { cx: 12, cy: 12, rx: 4, ry: 9 }],
    ['path', { d: 'M3 12h18M4.5 7.5h15M4.5 16.5h15' }],
  ],
}
const BOLD: IconName[] = ['sun', 'moon', 'menu', 'close']

const strokeWidth = computed(() => (BOLD.includes(name) ? 2 : 1.8))
</script>

<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    :stroke-width="strokeWidth"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <component
      :is="tag"
      v-for="([tag, attrs], index) in SHAPES[name]"
      :key="index"
      v-bind="attrs"
    />
  </svg>
</template>
