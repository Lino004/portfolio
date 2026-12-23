interface IOptions {
  max: number
  windowMs: number
  now?: () => number
}

/** Un abonné IPv6 dispose d'un /64 entier : il compte pour un seul visiteur. */
const networkOf = (ip: string): string => {
  if (!ip.includes(':')) return ip
  const mapped = /^::ffff:([\d.]+)$/i.exec(ip)?.[1]
  if (mapped) return mapped

  const [head = '', tail = ''] = ip.split('::')
  const start = head ? head.split(':') : []
  const end = tail ? tail.split(':') : []
  const zeros = Array<string>(Math.max(0, 8 - start.length - end.length)).fill('0')
  return [...start, ...zeros, ...end]
    .slice(0, 4)
    .map((group) => parseInt(group, 16).toString(16))
    .join(':')
}

/** Fenêtre glissante, en mémoire : suffisant pour un seul processus. */
const createRateLimit = ({ max, windowMs, now = Date.now }: IOptions) => {
  const hits = new Map<string, number[]>()

  /** Compte un passage ; `false` si la limite est déjà atteinte. */
  return (ip: string): boolean => {
    const current = now()
    for (const [key, times] of hits) {
      const recent = times.filter((time) => time > current - windowMs)
      if (recent.length > 0) hits.set(key, recent)
      else hits.delete(key)
    }

    const key = networkOf(ip)
    const times = hits.get(key) ?? []
    if (times.length >= max) return false
    hits.set(key, [...times, current])
    return true
  }
}

export default createRateLimit
