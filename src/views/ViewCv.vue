<script setup lang="ts">
import { computed } from 'vue'
import BaseButton from '@/components/base/BaseButton.vue'
import BreadCrumb from '@/components/base/BreadCrumb.vue'
import ContentError from '@/components/base/ContentError.vue'
import CvProfiles from '@/components/cv/CvProfiles.vue'
import CvSheet from '@/components/cv/CvSheet.vue'
import DecoSparkle from '@/components/deco/DecoSparkle.vue'
import useCv from '@/composables/useCv'
import useLang from '@/composables/useLang'
import useMessages from '@/composables/useMessages'
import useShareLink from '@/composables/useShareLink'
import { cvPdfPath } from '@/router/pages'

const lang = useLang()
const t = useMessages()
const shareLink = useShareLink()
const { data, isError, refetch } = useCv()

/** Nom du fichier enregistré : c'est lui que le recruteur retrouve dans ses téléchargements. */
const pdfName = computed(
  () =>
    data.value &&
    `${t.value.cv.file} ${t.value.cv.profiles[data.value.profile]} - ${data.value.identity.fullName}.pdf`,
)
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
      <div class="pf-row pf-row--10">
        <BaseButton
          class="ln-needs-js"
          variant="outline"
          glyph="↗"
          @click="shareLink(t.cv.copied)"
          >{{ t.share }}</BaseButton
        >
        <BaseButton glyph="↓" :href="cvPdfPath(data.profile, lang)" :download="pdfName">{{
          t.cv.pdf
        }}</BaseButton>
      </div>
    </div>
    <CvSheet :key="data.profile" :cv="data" />
  </div>
  <ContentError v-else-if="isError" @retry="refetch()" />
</template>
