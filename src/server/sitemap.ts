import { createMemoryHistory } from 'vue-router'
import createAppRouter from '@/router'
import { toCv, toPage } from '@/router/pages'
import { alternates } from '@/server/head'
import { escapeHtml } from '@/server/html'
import { CV_PROFILES } from '@/types/content'
import { LANGS, type Lang } from '@/types/i18n'

const PAGES = [
  (lang: Lang) => toPage('home', lang),
  (lang: Lang) => toPage('projects', lang),
  ...CV_PROFILES.map((profile) => (lang: Lang) => toCv(profile, lang)),
  (lang: Lang) => toPage('card', lang),
]

/** Toutes les pages à référencer, chacune avec ses traductions. */
export const createSitemap = (origin: string) => {
  const router = createAppRouter(createMemoryHistory())
  const urls = PAGES.flatMap((page) => {
    const path = (lang: Lang) => router.resolve(page(lang)).path
    const links = alternates(path, origin)
      .map(
        ({ hreflang, href }) =>
          `<xhtml:link rel="alternate" hreflang="${hreflang}" href="${escapeHtml(href)}"/>`,
      )
      .join('')
    return LANGS.map((lang) => `<url><loc>${escapeHtml(origin + path(lang))}</loc>${links}</url>`)
  })
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n')
}
