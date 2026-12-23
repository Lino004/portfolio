import { inject, onBeforeUnmount, onMounted } from 'vue'
import { ACTIVE_SECTION_KEY, type SectionName } from '@/types/router'

/** Repère de lecture, en part de la hauteur d'écran. */
const READING_LINE = 0.4

/** Suit la section lue parmi les éléments `[data-section]` de la page ; valeur vide : aucune. */
const useSectionSpy = () => {
  const active = inject(ACTIVE_SECTION_KEY)
  let sections: HTMLElement[] = []

  const update = () => {
    if (!active) return
    // En bas de page, la dernière section peut être trop courte pour atteindre le repère.
    const atBottom = scrollY > 0 && scrollY + innerHeight >= document.body.scrollHeight - 2
    const current = atBottom
      ? sections.at(-1)
      : sections
          .filter((section) => section.getBoundingClientRect().top <= innerHeight * READING_LINE)
          .at(-1)
    active.value = (current?.dataset.section || undefined) as SectionName | undefined
  }

  onMounted(() => {
    sections = [...document.querySelectorAll<HTMLElement>('[data-section]')]
    addEventListener('scroll', update, { passive: true })
    addEventListener('resize', update)
    update()
  })

  onBeforeUnmount(() => {
    removeEventListener('scroll', update)
    removeEventListener('resize', update)
    if (active) active.value = undefined
  })
}

export default useSectionSpy
