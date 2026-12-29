import type { RouteLocationNormalized, Router } from 'vue-router'
import MESSAGES from '@/i18n'
import { cvProfile, routeName } from '@/router/pages'
import type { Lang } from '@/types/i18n'

type Route = Pick<RouteLocationNormalized, 'meta' | 'params'>

/** Titre de l'onglet, des résultats de recherche et des statistiques. */
export const pageTitle = ({ meta, params }: Route) => {
  const { titles } = MESSAGES[meta.lang]
  if (meta.page === 'cv' || meta.page === 'cvPrint') return titles.cv[cvProfile(params)]
  return titles[meta.page]
}

/** Adresse de référence d'une page, sans paramètres ; aucune pour la page 404 et la page à imprimer. */
export const pagePath = (router: Router, { meta, params }: Route, lang: Lang = meta.lang) =>
  meta.page === 'notFound' || meta.print
    ? undefined
    : router.resolve({ name: routeName(meta.page, lang), params }).path
