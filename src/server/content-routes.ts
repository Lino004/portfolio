import { CV_PROFILES, type ContentApi } from '@/types/content'
import { LANGS } from '@/types/i18n'

const oneOf = <T extends string>(options: readonly T[], value?: string): T | undefined =>
  options.find((option) => option === value)

/** Répond à /api/content/<path> ; `undefined` si l'adresse ne correspond à aucun contenu. */
export const readContent = async (api: ContentApi, path: string[]): Promise<unknown> => {
  if (path.length === 1 && path[0] === 'site') return api.getSite()

  const [rawLang, page, rawProfile, ...rest] = path
  const lang = oneOf(LANGS, rawLang)
  if (!lang || rest.length > 0) return undefined

  if (page === 'cv') {
    const profile = oneOf(CV_PROFILES, rawProfile)
    return profile && api.getCv(lang, profile)
  }
  if (rawProfile !== undefined) return undefined
  if (page === 'home') return api.getHome(lang)
  if (page === 'projects') return api.getProjects(lang)
  if (page === 'card') return api.getCard(lang)
  return undefined
}
