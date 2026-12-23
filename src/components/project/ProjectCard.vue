<script setup lang="ts">
import { computed } from 'vue'
import BaseButton from '@/components/base/BaseButton.vue'
import BaseChip from '@/components/base/BaseChip.vue'
import ProjectMedia from '@/components/project/ProjectMedia.vue'
import BRANDS from '@/components/project/brands'
import useMessages from '@/composables/useMessages'
import type { Project } from '@/types/content'

interface IProps {
  project: Project
  /** Mise en avant : pleine largeur, badges et adresse du site. */
  featured?: boolean
}

const { project, featured = false } = defineProps<IProps>()

const t = useMessages()

const host = computed(() => new URL(project.url).host)
const icon = computed(() => BRANDS[project.id].icon)
const iconStyle = computed(() =>
  BRANDS[project.id].dark
    ? { '--icon-bg': 'var(--navy)', border: '1px solid rgba(220, 176, 110, 0.45)' }
    : undefined,
)
</script>

<template>
  <article class="ln-project" :class="{ 'ln-project--featured': featured }">
    <ProjectMedia :id="project.id" :name="project.name" />
    <div class="ln-project__body">
      <div v-if="featured" class="pf-row" style="gap: 8px">
        <BaseChip variant="accent">{{ t.project.featured }}</BaseChip>
        <BaseChip variant="success">{{ t.project.inProduction }}</BaseChip>
      </div>
      <div class="ln-project__head">
        <img
          class="ln-project__icon"
          :class="{ 'ln-project__icon--cover': icon.cover }"
          :src="icon.src"
          :width="icon.size[0]"
          :height="icon.size[1]"
          :style="iconStyle"
          alt=""
          loading="lazy"
          decoding="async"
        />
        <h3 class="ln-project__title">{{ project.title }}</h3>
      </div>
      <dl class="ln-ps">
        <div>
          <dt>{{ t.project.problem }}</dt>
          <dd>{{ project.problem }}</dd>
        </div>
        <div>
          <dt>{{ t.project.solution }}</dt>
          <dd>{{ project.solution }}</dd>
        </div>
      </dl>
      <ul class="ln-chip-list" aria-label="Stack">
        <BaseChip v-for="item in project.stack" :key="item" as="li" :small="!featured">{{
          item
        }}</BaseChip>
      </ul>
      <BaseButton
        class="ln-project__link"
        glyph="↗"
        :href="project.url"
        :size="featured ? 'md' : 'sm'"
        :variant="featured ? 'primary' : 'outline'"
        >{{ featured ? host : t.project.visit
        }}<span v-if="!featured" class="ln-sr"> {{ project.name }}</span></BaseButton
      >
    </div>
  </article>
</template>
