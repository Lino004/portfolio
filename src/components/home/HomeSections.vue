<script setup lang="ts">
import HomeAbout from '@/components/home/HomeAbout.vue'
import HomeContact from '@/components/home/HomeContact.vue'
import HomeCv from '@/components/home/HomeCv.vue'
import HomeExperience from '@/components/home/HomeExperience.vue'
import HomeHero from '@/components/home/HomeHero.vue'
import HomeProjects from '@/components/home/HomeProjects.vue'
import HomeStack from '@/components/home/HomeStack.vue'
import useLang from '@/composables/useLang'
import useSectionSpy from '@/composables/useSectionSpy'
import { SECTION_IDS } from '@/router/pages'
import type { HomeContent } from '@/types/content'
import type { SectionName } from '@/types/router'

interface IProps {
  content: HomeContent
}

const { content } = defineProps<IProps>()

const lang = useLang()
useSectionSpy()

/** Ancre du menu et repère du menu actif. */
const anchor = (section: SectionName) => ({
  id: SECTION_IDS[section][lang.value],
  'data-section': section,
})
</script>

<template>
  <HomeHero :identity="content.identity" :pitch="content.pitch" :years="content.years" />
  <HomeAbout
    v-bind="anchor('about')"
    :index="1"
    :paragraphs="content.about"
    :stats="content.stats"
  />
  <HomeStack v-bind="anchor('stack')" :index="2" :groups="content.stack" />
  <HomeProjects
    v-bind="anchor('projects')"
    :index="3"
    :featured="content.featuredProject"
    :projects="content.projects"
  />
  <HomeExperience v-bind="anchor('experience')" :index="4" :experiences="content.experiences" />
  <HomeCv v-bind="anchor('cv')" :index="5" :cvs="content.cvs" />
  <HomeContact v-bind="anchor('contact')" :index="6" :identity="content.identity" />
</template>
