import type { Theme } from '@/types/ui'

/** Clé lue aussi par le script bloquant d'index.html. */
const STORAGE_KEY = 'linoo-theme'

const currentTheme = (): Theme => {
  const { theme } = document.documentElement.dataset
  if (theme === 'light' || theme === 'dark') return theme
  return matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
}

const applyTheme = (theme: Theme) => {
  document.documentElement.dataset.theme = theme
  try {
    localStorage.setItem(STORAGE_KEY, theme)
  } catch {
    // Stockage indisponible : le choix vaut pour la page en cours.
  }
}

/** Client uniquement : à appeler depuis un gestionnaire d'événement. */
const useTheme = () => {
  /** Bascule avec un dévoilement circulaire depuis `origin`, quand le navigateur le permet. */
  const toggleTheme = async (origin: Element) => {
    const next: Theme = currentTheme() === 'dark' ? 'light' : 'dark'
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced || !('startViewTransition' in document)) return applyTheme(next)

    const { left, top, width, height } = origin.getBoundingClientRect()
    const x = left + width / 2
    const y = top + height / 2
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
    const transition = document.startViewTransition(() => applyTheme(next))

    try {
      await transition.ready
    } catch {
      // Transition ignorée (onglet masqué, double clic) : le thème, lui, est appliqué.
      return
    }
    document.documentElement.animate(
      {
        clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`],
      },
      { duration: 650, easing: 'ease-in-out', pseudoElement: '::view-transition-new(root)' },
    )
  }

  return { toggleTheme }
}

export default useTheme
