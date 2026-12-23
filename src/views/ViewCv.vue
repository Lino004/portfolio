<script setup lang="ts">
import BaseButton from '@/components/base/BaseButton.vue'
import BreadCrumb from '@/components/base/BreadCrumb.vue'
import ContentError from '@/components/base/ContentError.vue'
import CvProfiles from '@/components/cv/CvProfiles.vue'
import CvSheet from '@/components/cv/CvSheet.vue'
import DecoSparkle from '@/components/deco/DecoSparkle.vue'
import useCv from '@/composables/useCv'
import useMessages from '@/composables/useMessages'
import useShareLink from '@/composables/useShareLink'

const t = useMessages()
const shareLink = useShareLink()
const { data, isError, refetch } = useCv()
</script>

<template>
  <div v-if="data" class="pf-page pf-page--cv ln-container">
    <DecoSparkle size="24px" twinkle style="right: 16px; top: 36px" />
    <div class="pf-cv-intro">
      <BreadCrumb :label="t.cv.crumb" />
      <h1 class="pf-cv-title">{{ t.cv.title }}</h1>
      <p class="ln-lead" style="max-width: 600px">{{ t.cv.intro }}</p>
    </div>
    <div class="pf-cv-toolbar">
      <CvProfiles :current="data.profile" />
      <BaseButton class="ln-needs-js" variant="outline" glyph="↗" @click="shareLink(t.cv.copied)">{{
        t.cv.share
      }}</BaseButton>
    </div>
    <CvSheet :key="data.profile" :cv="data" />
  </div>
  <ContentError v-else-if="isError" @retry="refetch()" />
</template>
