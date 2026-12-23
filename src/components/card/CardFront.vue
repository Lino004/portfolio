<script setup lang="ts">
import { computed } from 'vue'
import BaseIcon from '@/components/base/BaseIcon.vue'
import CardBrace from '@/components/card/CardBrace.vue'
import DecoDisc from '@/components/deco/DecoDisc.vue'
import DecoDots from '@/components/deco/DecoDots.vue'
import DecoSparkle from '@/components/deco/DecoSparkle.vue'
import useLang from '@/composables/useLang'
import useMessages from '@/composables/useMessages'
import { toPage } from '@/router/pages'
import type { Identity } from '@/types/content'

interface IProps {
  identity: Identity
}

const { identity } = defineProps<IProps>()

const lang = useLang()
const t = useMessages()

const address = computed(() => identity.email.split('@'))
const mailLabel = computed(() => `${t.value.card.mail} ${identity.email}`)
</script>

<template>
  <section class="ln-bcard__face ln-bcard__face--front" :aria-label="t.card.front">
    <div class="ln-bcard__grid" aria-hidden="true"></div>
    <DecoDisc size="20cqw" stripe="rgba(var(--fg-rgb), 0.32)" style="right: -5cqw; bottom: -5cqw" />
    <DecoDots
      width="11cqw"
      height="5cqw"
      dot="rgba(255, 200, 61, 0.7)"
      style="left: 4.5cqw; bottom: 5cqw; background-size: 1.4cqw 1.4cqw"
    />
    <DecoSparkle size="2.6cqw" twinkle style="right: 9cqw; top: 6.5cqw" />
    <DecoSparkle size="1.6cqw" style="left: 30cqw; top: 4cqw; opacity: 0.7" />
    <div class="ln-bcard__logo" aria-hidden="true">Lin<span>·oo·</span></div>
    <span class="ln-bcard__stamp" aria-hidden="true">Fullstack dev</span>
    <div class="ln-bcard__center">
      <div class="ln-bcard__address">
        <a
          class="ln-bcard__icon ln-bcard__icon--lg"
          :href="`mailto:${identity.email}`"
          :aria-label="mailLabel"
          :title="mailLabel"
          ><BaseIcon name="mail"
        /></a>
        <CardBrace up />
        <b>{{ address[0] }}</b
        ><b class="ln-bcard__at">@</b><b>{{ address[1] }}</b>
        <CardBrace />
        <span></span>
        <CardBrace />
        <div class="ln-bcard__icons">
          <a
            v-for="{ id, label, handle, url } in identity.links"
            :key="id"
            class="ln-bcard__icon"
            :href="url"
            target="_blank"
            rel="noopener"
            :aria-label="`${label} - ${handle}`"
            :title="`${label} - ${handle}`"
            ><BaseIcon :name="id"
          /></a>
        </div>
        <span></span>
        <div style="padding-top: 0.8cqw">
          <RouterLink
            class="ln-bcard__icon"
            :to="toPage('home', lang)"
            :aria-label="t.header.home"
            :title="t.header.home"
            ><BaseIcon name="globe"
          /></RouterLink>
        </div>
      </div>
    </div>
    <div class="ln-bcard__glare" aria-hidden="true"></div>
  </section>
</template>
