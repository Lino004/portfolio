<script setup lang="ts">
import { useQuery } from '@tanstack/vue-query'
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import BreadCrumb from '@/components/base/BreadCrumb.vue'
import ContentError from '@/components/base/ContentError.vue'
import DecoSparkle from '@/components/deco/DecoSparkle.vue'
import useContentApi from '@/composables/useContentApi'
import useLang from '@/composables/useLang'
import useMessages from '@/composables/useMessages'
import { cvOptions } from '@/queries/content'
import { cvProfile } from '@/router/pages'

const route = useRoute()
const lang = useLang()
const t = useMessages()
const api = useContentApi()
const { data, isError, refetch } = useQuery(
  computed(() => cvOptions(api, lang.value, cvProfile(route.params))),
)
</script>

<template>
  <div v-if="data" class="pf-page pf-page--cv ln-container">
    <DecoSparkle size="24px" twinkle style="right: 16px; top: 36px" />
    <div class="pf-cv-intro">
      <BreadCrumb :label="t.cv.crumb" />
      <h1 class="pf-cv-title">{{ t.cv.title }}</h1>
      <p class="ln-lead" style="max-width: 600px">{{ t.cv.intro }}</p>
      <h2 class="ln-h2">{{ data.title }}</h2>
      <p class="pf-p">{{ data.summary }}</p>
    </div>
  </div>
  <ContentError v-else-if="isError" @retry="refetch()" />
</template>
