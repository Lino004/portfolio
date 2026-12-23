<script setup lang="ts">
interface IProps {
  up?: boolean
}

const { up = false } = defineProps<IProps>()
</script>

<template>
  <div class="ln-bcard__brace" :class="{ 'ln-bcard__brace--up': up }" aria-hidden="true">
    <div>
      <div></div>
      <div></div>
    </div>
    <div>
      <div></div>
      <div></div>
    </div>
  </div>
</template>
