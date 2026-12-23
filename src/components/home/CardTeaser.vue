<script setup lang="ts">
import { RouterLink } from 'vue-router'
import DecoDisc from '@/components/deco/DecoDisc.vue'
import useLang from '@/composables/useLang'
import useMessages from '@/composables/useMessages'
import { toPage } from '@/router/pages'

interface IProps {
  email: string
}

const { email } = defineProps<IProps>()

const lang = useLang()
const t = useMessages()
</script>

<template>
  <RouterLink class="ln-card-teaser" :to="toPage('card', lang)">
    <DecoDisc size="80px" stripe="rgba(var(--fg-rgb), 0.25)" style="right: -22px; bottom: -26px" />
    <span class="ln-card-teaser__mini" aria-hidden="true">
      <b>Lin<span style="color: var(--accent)">·oo·</span></b>
      <i></i>
      <small>{{ email }}</small>
    </span>
    <span class="ln-card-teaser__text">
      <span class="ln-card-teaser__title">{{ t.card.title }}</span>
      <span class="ln-card-teaser__sub">{{ t.contact.card }}</span>
    </span>
    <span class="ln-card-teaser__go" aria-hidden="true">↗</span>
  </RouterLink>
</template>
