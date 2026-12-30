<script setup lang="ts">
import { computed, inject, onBeforeUnmount, onMounted, ref, useTemplateRef, watch } from 'vue'
import { useRoute } from 'vue-router'
import BaseIcon from '@/components/base/BaseIcon.vue'
import WordMark from '@/components/base/WordMark.vue'
import LangSwitch from '@/components/layout/LangSwitch.vue'
import ThemeToggle from '@/components/layout/ThemeToggle.vue'
import useLang from '@/composables/useLang'
import useMessages from '@/composables/useMessages'
import { toPage, toSection } from '@/router/pages'
import { ACTIVE_SECTION_KEY, type SectionName } from '@/types/router'

const route = useRoute()
const lang = useLang()
const t = useMessages()
const activeSection = inject(ACTIVE_SECTION_KEY)

const menuOpen = ref(false)
const header = useTemplateRef('header')
const menuButton = useTemplateRef('menuButton')

const items = computed(() => {
  const { nav } = t.value
  // Fixé à la main : RouterLink ignore le hash et marquerait toutes les ancres de l'accueil.
  const item = (section: SectionName, page?: 'projects' | 'cv') => ({
    label: nav[section],
    to: page ? toPage(page, lang.value) : toSection(section, lang.value),
    current:
      page && route.meta.page === page
        ? ('page' as const)
        : activeSection?.value === section
          ? ('location' as const)
          : undefined,
  })

  return [
    item('about'),
    item('stack'),
    item('projects', 'projects'),
    item('experience'),
    item('cv', 'cv'),
    item('contact'),
  ]
})

const closeMenu = () => {
  menuOpen.value = false
}
// Sur le document : dans Safari, un clic ne donne pas le focus au bouton du menu.
const onKeydown = ({ key }: KeyboardEvent) => {
  if (key !== 'Escape' || !menuOpen.value) return
  closeMenu()
  menuButton.value?.focus()
}
const onDocumentClick = (event: MouseEvent) => {
  if (event.target instanceof Node && !header.value?.contains(event.target)) closeMenu()
}

watch(() => route.fullPath, closeMenu)

onMounted(() => {
  document.addEventListener('click', onDocumentClick)
  document.addEventListener('keydown', onKeydown)
})
onBeforeUnmount(() => {
  document.removeEventListener('click', onDocumentClick)
  document.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <header ref="header" class="ln-header">
    <div class="ln-container ln-header__bar">
      <RouterLink :to="toPage('home', lang)" :aria-label="t.header.home"><WordMark /></RouterLink>
      <nav class="ln-nav" :aria-label="t.header.mainNav">
        <RouterLink
          v-for="{ label, to, current } in items"
          :key="label"
          class="ln-nav__link"
          :to="to"
          :aria-current="current"
          >{{ label }}</RouterLink
        >
      </nav>
      <div class="ln-header__tools">
        <ThemeToggle />
        <LangSwitch />
        <button
          ref="menuButton"
          type="button"
          class="ln-menu-btn"
          :aria-label="t.header.menu"
          :aria-expanded="menuOpen"
          aria-controls="menu-mobile"
          @click="menuOpen = !menuOpen"
        >
          <BaseIcon :name="menuOpen ? 'close' : 'menu'" :size="20" />
        </button>
      </div>
    </div>
    <nav
      id="menu-mobile"
      class="ln-mobile-nav"
      :aria-label="t.header.mobileNav"
      :data-open="menuOpen || undefined"
    >
      <RouterLink
        v-for="{ label, to, current } in items"
        :key="label"
        :to="to"
        :aria-current="current"
        @click="closeMenu"
        >{{ label }}</RouterLink
      >
    </nav>
  </header>
</template>
