import type { Stats, StatsOptions } from '@/types/stats'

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

/** Envoie les visites à Umami, sans son script, ni cookie, ni stockage. */
const createStats = ({ url, websiteId }: StatsOptions): Stats => {
  const send = (hit: Record<string, string>) => {
    const payload = {
      website: websiteId,
      hostname: location.hostname,
      language: navigator.language,
      screen: `${screen.width}x${screen.height}`,
      ...hit,
    }
    // Une chaîne part en `text/plain` : le navigateur n'a pas d'autorisation CORS à demander.
    navigator.sendBeacon(`${url}/api/send`, JSON.stringify({ type: 'event', payload }))
  }
  // La provenance ne vaut que pour la première page : ensuite, le visiteur vient du site.
  let query = location.search
  let referrer = document.referrer
  if (referrer && new URL(referrer).origin === location.origin) referrer = ''
  let currentPath = location.pathname

  const stats: Stats = {
    page: (path, title) => {
      const hit = { url: path + query, title, ...(referrer && { referrer }) }
      currentPath = path
      query = referrer = ''
      whenVisible(() => send(hit))
    },
    event: (name) => send({ name, url: currentPath }),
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
