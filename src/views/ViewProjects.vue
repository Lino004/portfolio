<script setup lang="ts">
import { useQuery } from '@tanstack/vue-query'
import { computed } from 'vue'
import BreadCrumb from '@/components/base/BreadCrumb.vue'
import ContentError from '@/components/base/ContentError.vue'
import DecoSparkle from '@/components/deco/DecoSparkle.vue'
import useContentApi from '@/composables/useContentApi'
import useLang from '@/composables/useLang'
import useMessages from '@/composables/useMessages'
import { projectsOptions } from '@/queries/content'

const lang = useLang()
const t = useMessages()
const api = useContentApi()
const { data, isError, refetch } = useQuery(computed(() => projectsOptions(api, lang.value)))
</script>

<template>
  <div v-if="data" class="pf-page ln-container">
    <DecoSparkle size="24px" twinkle style="right: 10px; top: 40px" />
    <BreadCrumb :label="t.projects.crumb" />
    <div class="ln-heading" style="max-width: 720px; gap: 14px">
      <h1 class="ln-h1">{{ t.projects.title }}</h1>
      <p class="ln-lead ln-lead--lg">{{ t.projects.intro }}</p>
    </div>
    <ul class="pf-grid">
      <li v-for="project in data.projects" :key="project.id">
        <h2 class="ln-project__title">{{ project.title }}</h2>
      </li>
    </ul>
  </div>
  <ContentError v-else-if="isError" @retry="refetch()" />
</template>
