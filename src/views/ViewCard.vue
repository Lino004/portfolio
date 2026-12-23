<script setup lang="ts">
import BreadCrumb from '@/components/base/BreadCrumb.vue'
import DecoSparkle from '@/components/deco/DecoSparkle.vue'
import useMessages from '@/composables/useMessages'

const t = useMessages()
</script>

<template>
  <div class="pf-page pf-page--center ln-container">
    <DecoSparkle size="24px" twinkle style="right: 10px; top: 40px" />
    <BreadCrumb :label="t.card.crumb" />
    <div class="pf-center-head">
      <h1 class="ln-h1">{{ t.card.title }}</h1>
      <p class="ln-lead ln-lead--lg">{{ t.card.intro }}</p>
    </div>
  </div>
</template>
