<script setup lang="ts">
import SectionHeading from '@/components/base/SectionHeading.vue'
import HomeHero from '@/components/home/HomeHero.vue'
import useLang from '@/composables/useLang'
import useMessages from '@/composables/useMessages'
import { SECTION_IDS } from '@/router/pages'
import type { HomeContent } from '@/types/content'
import type { SectionName } from '@/types/router'

interface IProps {
  content: HomeContent
}

const { content } = defineProps<IProps>()

const lang = useLang()
const t = useMessages()

/** Ancre du menu. */
const anchor = (section: SectionName) => ({
  id: SECTION_IDS[section][lang.value],
})
</script>

<template>
  <HomeHero :identity="content.identity" :pitch="content.pitch" :years="content.years" />
  <section v-bind="anchor('about')" class="pf-section ln-container" aria-labelledby="about-title">
    <SectionHeading
      :index="1"
      :label="t.nav.about"
      :title="t.home.sections.about"
      title-id="about-title"
    />
  </section>
  <section v-bind="anchor('stack')" class="pf-section ln-container" aria-labelledby="stack-title">
    <SectionHeading
      :index="2"
      :label="t.nav.stack"
      :title="t.home.sections.stack"
      title-id="stack-title"
    />
  </section>
  <section
    v-bind="anchor('projects')"
    class="pf-section ln-container"
    aria-labelledby="projects-title"
  >
    <SectionHeading
      :index="3"
      :label="t.nav.projects"
      :title="t.home.sections.projects"
      title-id="projects-title"
    />
  </section>
  <section
    v-bind="anchor('experience')"
    class="pf-section ln-container"
    aria-labelledby="experience-title"
  >
    <SectionHeading
      :index="4"
      :label="t.nav.experience"
      :title="t.home.sections.experience"
      title-id="experience-title"
    />
  </section>
  <section v-bind="anchor('cv')" class="pf-section ln-container" aria-labelledby="cv-title">
    <SectionHeading :index="5" :label="t.nav.cv" :title="t.home.sections.cv" title-id="cv-title" />
  </section>
  <section
    v-bind="anchor('contact')"
    class="pf-section ln-container"
    aria-labelledby="contact-title"
  >
    <SectionHeading
      :index="6"
      :label="t.nav.contact"
      :title="t.home.sections.contact"
      title-id="contact-title"
    />
  </section>
</template>
