<script setup lang="ts">
import { computed } from 'vue'
import useMessages from '@/composables/useMessages'

/** Classe de coloration : mot-clé, chaîne, commentaire, booléen. */
type Token = [text: string, kind?: 'k' | 's' | 'c' | 'b']

const t = useMessages()

const lines = computed<Token[][]>(() => [
  [['const', 'k'], [' mouhayad = {']],
  [['  role: '], ["'Fullstack Senior'", 's'], [',']],
  [['  front: ['], ["'Vue.js'", 's'], [', '], ["'React'", 's'], ['],']],
  [['  back: ['], ["'.NET'", 's'], [', '], ["'Node.js'", 's'], ['],']],
  [['  db: '], ["'PostgreSQL'", 's'], [',']],
  [['  focus: '], ["'SaaS multi-tenant'", 's'], [',']],
  [['  base: '], ["'Dakar'", 's'], [',']],
  [['  available: '], ['true', 'b'], [',']],
  [['};']],
  [[`// ${t.value.home.codeComment}`, 'c'], [' ']],
])
</script>

<template>
  <div class="pf-code" aria-hidden="true">
    <div class="pf-code__bar"><i></i><i></i><i></i><span>mouhayad.ts</span></div>
    <pre><template v-for="(line, row) in lines" :key="row"><template v-if="row > 0">{{ '\n' }}</template><span v-for="([text, kind], column) in line" :key="column" :class="kind">{{ text }}</span></template><span class="pf-code__cursor"></span></pre>
  </div>
</template>
