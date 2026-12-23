<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import CvContacts from '@/components/cv/CvContacts.vue'
import CvHeading from '@/components/cv/CvHeading.vue'
import DecoDisc from '@/components/deco/DecoDisc.vue'
import DecoSparkle from '@/components/deco/DecoSparkle.vue'
import useLang from '@/composables/useLang'
import useMessages from '@/composables/useMessages'
import { toCv } from '@/router/pages'
import type { CvContent } from '@/types/content'
import { displayUrl } from '@/utils/url'

interface IProps {
  cv: CvContent
  /** Seule dans la page, à imprimer : le nom devient le titre principal et la page 2 a son en-tête. */
  standalone?: boolean
}

const { cv, standalone = false } = defineProps<IProps>()

const router = useRouter()
const lang = useLang()
const t = useMessages()

const headings = computed(() =>
  standalone
    ? { name: 'h1', section: 'h2', item: 'h3' }
    : { name: 'h2', section: 'h3', item: 'h4' },
)
const address = computed(
  () => displayUrl(cv.identity.website) + router.resolve(toCv(cv.profile, lang.value)).path,
)
</script>

<template>
  <article class="ln-sheet" aria-labelledby="cv-name">
    <header class="ln-sheet__head">
      <div class="ln-sheet__grid-deco" aria-hidden="true"></div>
      <DecoDisc size="110px" stripe="rgba(16, 20, 58, 0.14)" style="right: -26px; bottom: -30px" />
      <DecoSparkle size="18px" color="var(--violet)" style="right: 30px; top: 26px" />
      <DecoSparkle size="9px" color="var(--accent)" style="right: 62px; top: 56px" />
      <div class="ln-sheet__id">
        <span class="ln-sheet__mark" aria-hidden="true">Lin<span>·oo·</span></span>
        <component :is="headings.name" id="cv-name" class="ln-sheet__name">{{
          cv.identity.fullName
        }}</component>
        <p class="ln-sheet__title">{{ cv.title }}</p>
        <CvContacts class="ln-sheet__contacts" :identity="cv.identity" />
      </div>
    </header>
    <div class="ln-sheet__grid">
      <div class="ln-sheet__aside">
        <section class="ln-sheet__sec" style="gap: 14px">
          <CvHeading :tag="headings.section" number="01">{{ t.cv.sheet.skills }}</CvHeading>
          <div v-for="{ name, items } in cv.skills" :key="name" class="ln-sheet__group">
            <component :is="headings.item" class="ln-sheet__label">{{ name }}</component>
            <ul class="ln-sheet__skills">
              <li v-for="item in items" :key="item">{{ item }}</li>
            </ul>
          </div>
        </section>
        <section class="ln-sheet__sec">
          <CvHeading :tag="headings.section" number="04">{{ t.cv.sheet.education }}</CvHeading>
          <div v-for="{ title, school, period } in cv.education" :key="title" class="ln-sheet__edu">
            <component :is="headings.item" class="ln-sheet__item">{{ title }}</component>
            <span>{{ school }}</span>
            <span class="ln-sheet__date">{{ period }}</span>
          </div>
        </section>
        <section class="ln-sheet__sec" style="gap: 10px">
          <CvHeading :tag="headings.section" number="05">{{ t.cv.sheet.languages }}</CvHeading>
          <ul class="ln-sheet__langs">
            <li v-for="{ name, level } in cv.languages" :key="name">
              <b>{{ name }}</b
              ><span>{{ level }}</span>
            </li>
          </ul>
        </section>
        <section class="ln-sheet__sec" style="gap: 10px">
          <CvHeading :tag="headings.section" number="06">{{ t.cv.sheet.interests }}</CvHeading>
          <p class="ln-sheet__small">{{ cv.interests }}</p>
        </section>
      </div>
      <div class="ln-sheet__main">
        <section class="ln-sheet__sec" style="gap: 10px">
          <CvHeading :tag="headings.section" number="00" main>{{ t.cv.sheet.summary }}</CvHeading>
          <p class="ln-sheet__p">{{ cv.summary }}</p>
        </section>
        <section class="ln-sheet__sec" style="gap: 14px">
          <CvHeading :tag="headings.section" number="02" main>{{
            t.cv.sheet.experience
          }}</CvHeading>
          <ol class="ln-sheet__exp">
            <li v-for="job in cv.experiences" :key="job.id" class="ln-sheet__job">
              <div class="ln-sheet__jobtop">
                <component :is="headings.item" class="ln-sheet__item">{{ job.role }}</component>
                <span class="ln-sheet__date">{{ job.period }}</span>
              </div>
              <p class="ln-sheet__company">
                {{ job.company }}<span> · {{ job.place }}</span>
              </p>
              <ul class="ln-sheet__bullets">
                <li v-for="highlight in job.highlights" :key="highlight">{{ highlight }}</li>
              </ul>
            </li>
          </ol>
        </section>
        <section class="ln-sheet__sec" style="gap: 10px">
          <CvHeading :tag="headings.section" number="03" main>{{ t.cv.sheet.project }}</CvHeading>
          <div class="ln-sheet__project">
            <DecoDisc
              size="70px"
              stripe="rgba(var(--fg-rgb), 0.22)"
              style="right: -18px; top: -18px"
            />
            <div class="ln-sheet__jobtop">
              <component :is="headings.item" class="ln-sheet__item">{{
                cv.project.name
              }}</component>
              <a :href="cv.project.url" target="_blank" rel="noopener"
                >{{ displayUrl(cv.project.url) }} <span aria-hidden="true">↗</span></a
              >
            </div>
            <ul class="ln-sheet__bullets">
              <li v-for="highlight in cv.project.highlights" :key="highlight">{{ highlight }}</li>
            </ul>
          </div>
        </section>
      </div>
    </div>
    <div v-if="standalone" class="ln-sheet__running" aria-hidden="true">
      <span>{{ cv.identity.fullName }}</span
      ><span>{{ cv.title }}</span>
    </div>
    <footer class="ln-sheet__foot">
      <span>{{ address }}</span
      ><span>{{ cv.updated }}</span>
    </footer>
  </article>
</template>
