<script setup lang="ts">
import { useQuery } from '@tanstack/vue-query'
import { computed, ref } from 'vue'
import BaseButton from '@/components/base/BaseButton.vue'
import BreadCrumb from '@/components/base/BreadCrumb.vue'
import ContentError from '@/components/base/ContentError.vue'
import BusinessCard from '@/components/card/BusinessCard.vue'
import DecoDisc from '@/components/deco/DecoDisc.vue'
import DecoSparkle from '@/components/deco/DecoSparkle.vue'
import useContentApi from '@/composables/useContentApi'
import useLang from '@/composables/useLang'
import useMessages from '@/composables/useMessages'
import useShareLink from '@/composables/useShareLink'
import { cardOptions } from '@/queries/content'
import { CARD_IMAGE_PATHS, VCARD_PATHS } from '@/router/pages'

const lang = useLang()
const t = useMessages()
const api = useContentApi()
const shareLink = useShareLink()
const { data, isError, refetch } = useQuery(computed(() => cardOptions(api, lang.value)))

const flipped = ref(false)
</script>

<template>
  <div v-if="data" class="pf-page pf-page--center ln-container">
    <DecoSparkle size="24px" delay="0.5s" twinkle style="right: 10px; top: 40px" />
    <DecoDisc size="90px" float style="left: -46px; top: 320px" />
    <BreadCrumb :label="t.card.crumb" />
    <div class="pf-center-head">
      <h1 class="ln-h1">{{ t.card.title }}</h1>
      <p class="ln-lead ln-lead--lg">{{ t.card.intro }}</p>
    </div>
    <BusinessCard
      v-model:flipped="flipped"
      :identity="data.identity"
      :qr="data.qr"
      style="margin-top: 8px"
    />
    <p class="pf-hint ln-needs-js">{{ t.card.hint }}</p>
    <div class="pf-actions pf-actions--center">
      <BaseButton class="ln-needs-js" size="lg" @click="flipped = !flipped">
        <span aria-hidden="true">↻</span
        ><span>{{ flipped ? t.card.showFront : t.card.showBack }}</span>
      </BaseButton>
      <BaseButton
        class="ln-needs-js"
        size="lg"
        variant="outline"
        glyph="↗"
        @click="shareLink(t.card.copied)"
        >{{ t.share }}</BaseButton
      >
      <BaseButton size="lg" variant="outline" glyph="↓" :href="VCARD_PATHS[lang]" download
        >vCard (.vcf)</BaseButton
      >
      <BaseButton size="lg" variant="outline" glyph="↓" :href="CARD_IMAGE_PATHS[lang]" download>{{
        t.card.image
      }}</BaseButton>
    </div>
  </div>
  <ContentError v-else-if="isError" @retry="refetch()" />
</template>
