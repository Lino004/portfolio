<script setup lang="ts">
import BreadCrumb from '@/components/base/BreadCrumb.vue'
import DecoSparkle from '@/components/deco/DecoSparkle.vue'
import useMessages from '@/composables/useMessages'

const t = useMessages()
</script>

<template>
  <div class="pf-page pf-page--cv ln-container">
    <DecoSparkle size="24px" twinkle style="right: 16px; top: 36px" />
    <div class="pf-cv-intro">
      <BreadCrumb :label="t.cv.crumb" />
      <h1 class="pf-cv-title">{{ t.cv.title }}</h1>
      <p class="ln-lead" style="max-width: 600px">{{ t.cv.intro }}</p>
    </div>
  </div>
</template>
