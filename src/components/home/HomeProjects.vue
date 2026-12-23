<script setup lang="ts">
import BaseButton from '@/components/base/BaseButton.vue'
import SectionHeading from '@/components/base/SectionHeading.vue'
import DecoDisc from '@/components/deco/DecoDisc.vue'
import ProjectCard from '@/components/project/ProjectCard.vue'
import useLang from '@/composables/useLang'
import useMessages from '@/composables/useMessages'
import { toPage } from '@/router/pages'
import type { Project } from '@/types/content'

interface IProps {
  index: number
  featured: Project
  projects: Project[]
}

const { index, featured, projects } = defineProps<IProps>()

const lang = useLang()
const t = useMessages()
</script>

<template>
  <section class="pf-section ln-container pf-col pf-col--40" aria-labelledby="projects-title">
    <DecoDisc size="70px" float delay="1.5s" style="right: -50px; top: 60px" />
    <div class="pf-head-row">
      <SectionHeading
        :index="index"
        :label="t.nav.projects"
        :title="t.home.sections.projects"
        title-id="projects-title"
        >{{ t.home.intros.projects }}</SectionHeading
      >
      <BaseButton variant="outline" glyph="↗" :to="toPage('projects', lang)">{{
        t.home.allProjects
      }}</BaseButton>
    </div>
    <ProjectCard :project="featured" featured />
    <div class="pf-grid pf-grid--380 pf-grid--offset">
      <ProjectCard v-for="project in projects" :key="project.id" :project="project" />
    </div>
    <BaseButton class="pf-self-center" size="lg" glyph="↗" :to="toPage('projects', lang)">{{
      t.home.allProjects
    }}</BaseButton>
  </section>
</template>
