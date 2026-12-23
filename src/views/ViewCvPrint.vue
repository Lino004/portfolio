<script setup lang="ts">
import ContentError from '@/components/base/ContentError.vue'
import CvContacts from '@/components/cv/CvContacts.vue'
import useCv from '@/composables/useCv'
import useMessages from '@/composables/useMessages'
import { displayUrl } from '@/utils/url'

const t = useMessages()
const { data: cv, isError, refetch } = useCv()
</script>

<template>
  <!-- Une colonne, dans l'ordre de lecture : les logiciels de tri des CV lisent mal deux colonnes. -->
  <main v-if="cv" class="cv-print">
    <header>
      <h1>{{ cv.identity.fullName }}</h1>
      <p class="cv-print__title">{{ cv.title }}</p>
      <CvContacts class="cv-print__contacts" :identity="cv.identity" />
    </header>
    <section>
      <h2>{{ t.cv.sheet.summary }}</h2>
      <p>{{ cv.summary }}</p>
    </section>
    <section>
      <h2>{{ t.cv.sheet.skills }}</h2>
      <dl class="cv-print__pairs">
        <div v-for="{ name, items } in cv.skills" :key="name">
          <dt>{{ name }}</dt>
          <dd>{{ items.join(', ') }}</dd>
        </div>
      </dl>
    </section>
    <section>
      <h2>{{ t.cv.sheet.experience }}</h2>
      <article v-for="job in cv.experiences" :key="job.id">
        <h3>{{ job.role }}</h3>
        <p class="cv-print__meta">{{ job.company }} · {{ job.place }} · {{ job.period }}</p>
        <ul>
          <li v-for="highlight in job.highlights" :key="highlight">{{ highlight }}</li>
        </ul>
      </article>
    </section>
    <section>
      <h2>{{ t.cv.sheet.project }}</h2>
      <article>
        <h3>{{ cv.project.name }}</h3>
        <p class="cv-print__meta">
          <a :href="cv.project.url">{{ displayUrl(cv.project.url) }}</a>
        </p>
        <ul>
          <li v-for="highlight in cv.project.highlights" :key="highlight">{{ highlight }}</li>
        </ul>
      </article>
    </section>
    <section>
      <h2>{{ t.cv.sheet.education }}</h2>
      <article v-for="{ title, school, period } in cv.education" :key="title">
        <h3>{{ title }}</h3>
        <p class="cv-print__meta">{{ school }} · {{ period }}</p>
      </article>
    </section>
    <section>
      <h2>{{ t.cv.sheet.languages }}</h2>
      <dl class="cv-print__pairs">
        <div v-for="{ name, level } in cv.languages" :key="name">
          <dt>{{ name }}</dt>
          <dd>{{ level }}</dd>
        </div>
      </dl>
    </section>
    <section>
      <h2>{{ t.cv.sheet.interests }}</h2>
      <p>{{ cv.interests }}</p>
    </section>
  </main>
  <ContentError v-else-if="isError" @retry="refetch()" />
</template>
