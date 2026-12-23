<script setup lang="ts">
import { useQuery } from '@tanstack/vue-query'
import { computed } from 'vue'
import BreadCrumb from '@/components/base/BreadCrumb.vue'
import ContentError from '@/components/base/ContentError.vue'
import BusinessCard from '@/components/card/BusinessCard.vue'
import DecoDisc from '@/components/deco/DecoDisc.vue'
import DecoSparkle from '@/components/deco/DecoSparkle.vue'
import useContentApi from '@/composables/useContentApi'
import useLang from '@/composables/useLang'
import useMessages from '@/composables/useMessages'
import { cardOptions } from '@/queries/content'

const lang = useLang()
const t = useMessages()
const api = useContentApi()
const { data, isError, refetch } = useQuery(computed(() => cardOptions(api, lang.value)))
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
    <BusinessCard :identity="data.identity" :qr="data.qr" style="margin-top: 8px" />
  </div>
  <ContentError v-else-if="isError" @retry="refetch()" />
</template>
