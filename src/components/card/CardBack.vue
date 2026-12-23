<script setup lang="ts">
import DecoDisc from '@/components/deco/DecoDisc.vue'
import DecoDots from '@/components/deco/DecoDots.vue'
import DecoSparkle from '@/components/deco/DecoSparkle.vue'
import useMessages from '@/composables/useMessages'
import type { CardContent } from '@/types/content'

const { identity, qr } = defineProps<CardContent>()

const t = useMessages()
</script>

<template>
  <section class="ln-bcard__face ln-bcard__face--back" :aria-label="t.card.back">
    <div class="ln-bcard__id">
      <DecoSparkle size="2.2cqw" delay="1.1s" twinkle style="left: 44%; top: 5cqw" />
      <DecoDisc
        size="18cqw"
        stripe="rgba(var(--fg-rgb), 0.22)"
        style="left: -6cqw; bottom: -6cqw"
      />
      <div class="ln-bcard__who">
        <span class="ln-bcard__photo ln-bcard__mono" aria-hidden="true">L<span>·</span></span>
        <div style="display: flex; flex-direction: column; gap: 0.6cqw; min-width: 0">
          <span class="ln-bcard__name">{{ identity.name }}</span>
          <span class="ln-bcard__mark" aria-hidden="true">Lin<span>·oo·</span></span>
        </div>
      </div>
      <div class="ln-bcard__role">
        <b>{{ identity.role }}</b>
        <span>{{ identity.techs }}</span>
      </div>
      <div class="ln-bcard__avail"><i aria-hidden="true"></i>{{ identity.availability }}</div>
    </div>
    <div class="ln-bcard__qrside">
      <DecoDots
        width="9cqw"
        height="5cqw"
        style="right: 2.6cqw; top: 2.6cqw; opacity: 0.45; background-size: 1.4cqw 1.4cqw"
      />
      <div class="ln-bcard__qr">
        <svg
          :viewBox="`0 0 ${qr.size} ${qr.size}`"
          shape-rendering="crispEdges"
          role="img"
          :aria-label="t.card.qr"
        >
          <path :d="qr.path" />
        </svg>
        <div class="ln-bcard__qrmark" aria-hidden="true">L·</div>
      </div>
      <span class="ln-bcard__qrcap">{{ t.card.scan }}</span>
    </div>
    <div class="ln-bcard__glare" aria-hidden="true"></div>
  </section>
</template>
