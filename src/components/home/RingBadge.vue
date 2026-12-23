<script setup lang="ts">
import { useId } from 'vue'

interface IProps {
  /** Texte tournant, décoratif. */
  ring: string
  value: string
  label: string
}

const { ring, value, label } = defineProps<IProps>()

const pathId = useId()
</script>

<template>
  <div class="ln-ring-badge">
    <svg class="ln-ring-badge__ring" viewBox="0 0 120 120" aria-hidden="true">
      <defs>
        <path :id="pathId" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
      </defs>
      <text>
        <textPath :href="`#${pathId}`" textLength="286" lengthAdjust="spacing">{{ ring }}</textPath>
      </text>
    </svg>
    <div class="ln-ring-badge__core">
      <span class="ln-ring-badge__value">{{ value }}</span>
      <span class="ln-ring-badge__label">{{ label }}</span>
    </div>
  </div>
</template>
