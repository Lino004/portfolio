<script setup lang="ts">
import ContentError from '@/components/base/ContentError.vue'
import CvSheet from '@/components/cv/CvSheet.vue'
import useCv from '@/composables/useCv'

const { data: cv, isError, refetch } = useCv()
</script>

<template>
  <main v-if="cv" class="cv-print">
    <CvSheet :cv="cv" standalone />
  </main>
  <ContentError v-else-if="isError" @retry="refetch()" />
</template>
