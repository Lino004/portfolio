<script setup lang="ts">
import type { Identity } from '@/types/content'
import { displayUrl } from '@/utils/url'

interface IProps {
  identity: Identity
}

const { identity } = defineProps<IProps>()
</script>

<template>
  <ul>
    <li>{{ identity.location }}</li>
    <li>
      <a :href="`mailto:${identity.email}`">{{ identity.email }}</a>
    </li>
    <li>
      <a :href="identity.website">{{ displayUrl(identity.website) }}</a>
    </li>
    <li v-for="{ id, url } in identity.links" :key="id">
      <a :href="url" target="_blank" rel="noopener">{{ displayUrl(url) }}</a>
    </li>
  </ul>
</template>
