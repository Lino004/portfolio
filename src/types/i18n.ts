import type fr from '@/i18n/fr'

export const LANGS = ['fr', 'en'] as const
export type Lang = (typeof LANGS)[number]

/** Le français fait référence : une clé absente de l'anglais casse le typecheck. */
export type Messages = typeof fr
