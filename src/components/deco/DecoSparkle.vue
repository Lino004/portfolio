<script setup lang="ts">
interface IProps {
  size?: string
  twinkle?: boolean
  delay?: string
  /** Couleur CSS ; par défaut, celle du thème. */
  color?: string
}

const { size = '22px', twinkle = false, delay, color } = defineProps<IProps>()
</script>

<!-- La position se donne en `style` sur le composant : elle s'applique à l'enveloppe, l'animation à la forme. -->
<template>
  <div class="ln-deco" aria-hidden="true">
    <span
      class="ln-sparkle"
      :class="{ 'ln-sparkle--twinkle': twinkle }"
      :style="{ '--size': size, '--delay': delay, '--star': color }"
    ></span>
  </div>
</template>
