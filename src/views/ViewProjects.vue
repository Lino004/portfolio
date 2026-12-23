<script setup lang="ts">
import { useQuery } from '@tanstack/vue-query'
import { computed } from 'vue'
import BaseButton from '@/components/base/BaseButton.vue'
import BreadCrumb from '@/components/base/BreadCrumb.vue'
import ContentError from '@/components/base/ContentError.vue'
import DecoDisc from '@/components/deco/DecoDisc.vue'
import DecoSparkle from '@/components/deco/DecoSparkle.vue'
import ProjectCard from '@/components/project/ProjectCard.vue'
import useContentApi from '@/composables/useContentApi'
import useLang from '@/composables/useLang'
import useMessages from '@/composables/useMessages'
import { projectsOptions } from '@/queries/content'
import { toSection } from '@/router/pages'

const lang = useLang()
const t = useMessages()
const api = useContentApi()
const { data, isError, refetch } = useQuery(computed(() => projectsOptions(api, lang.value)))
</script>

<template>
  <div v-if="data" class="pf-page ln-container">
    <DecoSparkle size="24px" twinkle style="right: 10px; top: 40px" />
    <DecoDisc size="90px" float style="right: -50px; top: 180px" />
    <BreadCrumb :label="t.projects.crumb" />
    <div class="ln-heading" style="max-width: 720px; gap: 14px">
      <h1 class="ln-h1">{{ t.projects.title }}</h1>
      <p class="ln-lead ln-lead--lg">{{ t.projects.intro }}</p>
    </div>
    <div class="pf-grid pf-grid--360">
      <ProjectCard
        v-for="(project, i) in data.projects"
        :key="project.id"
        class="pf-project-in"
        :project="project"
        detailed
        :style="{ animationDelay: `${i * 0.08}s` }"
      />
    </div>
    <BaseButton
      class="pf-self-center"
      size="lg"
      glyph="↗"
      :to="toSection('contact', lang)"
      style="margin-top: 20px"
      >{{ t.projects.contact }}</BaseButton
    >
  </div>
  <ContentError v-else-if="isError" @retry="refetch()" />
</template>
