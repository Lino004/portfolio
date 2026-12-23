import type { RouteLocationNormalized } from 'vue-router'
import { siteOptions } from '@/queries/content'
import type { RouteLoaderContext } from '@/types/router'

/** Charge les données d'une route : avant le rendu sur le serveur, avant l'affichage côté client. */
const loadRoute = ({ meta }: RouteLocationNormalized, context: RouteLoaderContext) =>
  Promise.all([
    context.queryClient.ensureQueryData(siteOptions(context.api)),
    meta.loader?.(context, meta.lang),
  ])

export default loadRoute
