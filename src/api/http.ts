import type { ContentApi } from '@/types/content'

interface IOptions {
  baseUrl?: string
  fetch?: typeof globalThis.fetch
  timeoutMs?: number
}

/** Contenu demandé au serveur, pour les navigations côté client. */
const createHttpContentApi = ({
  baseUrl = '/api/content',
  fetch = globalThis.fetch,
  timeoutMs = 8000,
}: IOptions = {}): ContentApi => {
  const get = async <T>(path: string): Promise<T> => {
    const response = await fetch(`${baseUrl}/${path}`, { signal: AbortSignal.timeout(timeoutMs) })
    if (!response.ok) throw new Error(`Réponse ${response.status} : ${path}`)
    return (await response.json()) as T
  }

  return {
    getSite: () => get('site'),
    getHome: (lang) => get(`${lang}/home`),
    getProjects: (lang) => get(`${lang}/projects`),
    getCv: (lang, profile) => get(`${lang}/cv/${profile}`),
    getCard: (lang) => get(`${lang}/card`),
  }
}

export default createHttpContentApi
