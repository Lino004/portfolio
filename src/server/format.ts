import type { YearMonth } from '@/types/content-source'
import type { Lang } from '@/types/i18n'

interface IPeriod {
  start: YearMonth
  end?: YearMonth
}

const PRESENT: Record<Lang, string> = { fr: 'aujourd’hui', en: 'present' }

const formatMonth = (month: YearMonth, lang: Lang) =>
  new Intl.DateTimeFormat(lang, { month: 'short', year: 'numeric', timeZone: 'UTC' }).format(
    new Date(`${month}-01T00:00:00Z`),
  )

export const yearPeriod = ({ start, end }: IPeriod, lang: Lang) =>
  `${start.slice(0, 4)} - ${end?.slice(0, 4) ?? PRESENT[lang]}`

export const monthPeriod = ({ start, end }: IPeriod, lang: Lang) =>
  `${formatMonth(start, lang)} – ${end ? formatMonth(end, lang) : PRESENT[lang]}`

/** Espace insécable avant la ponctuation double, dans tous les textes : évite un « : » seul en début de ligne. */
export const frenchSpacing = <T>(value: T): T => {
  if (typeof value === 'string') return value.replace(/ (?=[:;?!»])|(?<=«) /g, '\u00a0') as T
  if (Array.isArray(value)) return value.map(frenchSpacing) as T
  if (typeof value === 'object' && value !== null) {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, frenchSpacing(item)]),
    ) as T
  }
  return value
}
