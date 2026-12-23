<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, useTemplateRef, watch } from 'vue'
import { useRoute } from 'vue-router'
import BaseIcon from '@/components/base/BaseIcon.vue'
import WordMark from '@/components/base/WordMark.vue'
import LangSwitch from '@/components/layout/LangSwitch.vue'
import ThemeToggle from '@/components/layout/ThemeToggle.vue'
import useLang from '@/composables/useLang'
import useMessages from '@/composables/useMessages'
import { toPage, toSection } from '@/router/pages'

const route = useRoute()
const lang = useLang()
const t = useMessages()

const menuOpen = ref(false)
const header = useTemplateRef('header')
const menuButton = useTemplateRef('menuButton')

const items = computed(() => {
  const { nav } = t.value
  // RouterLink ignore le hash et marquerait toutes les ancres de l'accueil comme page courante.
  const current = (page: 'projects' | 'cv') =>
    route.meta.page === page ? ('page' as const) : undefined

  return [
    { label: nav.about, to: toSection('about', lang.value), current: undefined },
    { label: nav.stack, to: toSection('stack', lang.value), current: undefined },
    { label: nav.projects, to: toPage('projects', lang.value), current: current('projects') },
    { label: nav.experience, to: toSection('experience', lang.value), current: undefined },
    { label: nav.cv, to: toPage('cv', lang.value), current: current('cv') },
    { label: nav.contact, to: toSection('contact', lang.value), current: undefined },
  ]
})

const closeMenu = () => {
  menuOpen.value = false
}
const onEscape = () => {
  if (!menuOpen.value) return
  closeMenu()
  menuButton.value?.focus()
}
const onDocumentClick = (event: MouseEvent) => {
  if (event.target instanceof Node && !header.value?.contains(event.target)) closeMenu()
}

watch(() => route.fullPath, closeMenu)

onMounted(() => document.addEventListener('click', onDocumentClick))
onBeforeUnmount(() => document.removeEventListener('click', onDocumentClick))
</script>

<template>
  <header ref="header" class="ln-header" @keydown.esc="onEscape">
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
