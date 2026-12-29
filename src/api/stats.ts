import type { Stats } from '@/types/stats'

/** Code par lequel GoatCounter reconnaît un navigateur piloté, et l'écarte des visites. */
const WEBDRIVER = '153'

const TRACKED_HOST = /^(?:www\.)?(linkedin|github|gitlab)\.com$/

/** Nom de l'événement d'un lien suivi : téléchargement, ou profil en ligne. */
export const linkEvent = (link: HTMLAnchorElement): string | undefined => {
  if (link.hasAttribute('download')) {
    return `telechargement/${link.pathname.replace(/^\/(media\/)?/, '')}`
  }
  const [, profile] = TRACKED_HOST.exec(link.hostname) ?? []
  return profile && `profil/${profile}`
}

/** Une page préchargée ou ouverte dans un onglet caché n'est comptée qu'une fois vue. */
const whenVisible = (send: () => void) => {
  if (document.visibilityState === 'visible') return send()
  document.addEventListener('visibilitychange', () => whenVisible(send), { once: true })
}

/** Envoie les visites à GoatCounter, sans cookie ni stockage. */
const createStats = (statsUrl: string): Stats => {
  const send = (hit: Record<string, string>) => {
    const params = new URLSearchParams({
      ...hit,
      s: String(screen.width),
      rnd: Math.random().toString(36).slice(2, 7),
    })
    if (navigator.webdriver) params.set('b', WEBDRIVER)
    navigator.sendBeacon(`${statsUrl}/count?${params}`)
  }
  // La provenance ne vaut que pour la première page : ensuite, le visiteur vient du site.
  let source: Record<string, string> = {}
  if (location.search) source.q = location.search
  if (document.referrer && new URL(document.referrer).origin !== location.origin) {
    source.r = document.referrer
  }

  const stats: Stats = {
    page: (path, title) => {
      const hit = { p: path, t: title, ...source }
      source = {}
      whenVisible(() => send(hit))
    },
    event: (name) => send({ p: name, e: 'true' }),
  }

  const trackLink = ({ target }: Event) => {
    const link = target instanceof Element && target.closest('a')
    const name = link && linkEvent(link)
    if (name) stats.event(name)
  }
  document.addEventListener('click', trackLink)

  return stats
}

export default createStats
