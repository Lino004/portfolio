<script setup lang="ts">
import useLang from '@/composables/useLang'
import useMessages from '@/composables/useMessages'
import { toPage } from '@/router/pages'

interface IProps {
  label: string
}

const { label } = defineProps<IProps>()

const lang = useLang()
const t = useMessages()
</script>

<template>
  <nav class="ln-crumb" :aria-label="t.breadcrumb">
    <RouterLink :to="toPage('home', lang)">mhyad.com</RouterLink>
    <span aria-hidden="true">/</span>
    <span aria-current="page">{{ label }}</span>
  </nav>
</template>
