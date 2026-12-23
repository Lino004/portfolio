<script setup lang="ts">
import { useQuery } from '@tanstack/vue-query'
import { computed } from 'vue'
import ContentError from '@/components/base/ContentError.vue'
import HomeSections from '@/components/home/HomeSections.vue'
import useContentApi from '@/composables/useContentApi'
import useLang from '@/composables/useLang'
import { homeOptions } from '@/queries/content'

const lang = useLang()
const api = useContentApi()
const { data, isError, refetch } = useQuery(computed(() => homeOptions(api, lang.value)))
</script>

<template>
  <HomeSections v-if="data" :content="data" />
  <ContentError v-else-if="isError" @retry="refetch()" />
</template>
