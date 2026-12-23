<script setup lang="ts">
import BreadCrumb from '@/components/base/BreadCrumb.vue'
import DecoSparkle from '@/components/deco/DecoSparkle.vue'
import useMessages from '@/composables/useMessages'

const t = useMessages()
</script>

<template>
  <div class="pf-page ln-container">
    <DecoSparkle size="24px" twinkle style="right: 10px; top: 40px" />
    <BreadCrumb :label="t.projects.crumb" />
    <div class="ln-heading" style="max-width: 720px; gap: 14px">
      <h1 class="ln-h1">{{ t.projects.title }}</h1>
      <p class="ln-lead ln-lead--lg">{{ t.projects.intro }}</p>
    </div>
  </div>
</template>
