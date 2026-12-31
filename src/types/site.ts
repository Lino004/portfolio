import type { StatsOptions } from '@/types/stats'

/** Réglages lus au démarrage du serveur : la même image sert en préproduction et en production. */
export interface SiteOptions {
  /** Origine publique, sans barre finale : « https://mhyad.com ». */
  origin: string
  /** Absente, rien n'est mesuré. */
  stats?: StatsOptions
}

/** Balise `<meta>` par laquelle le serveur transmet `stats` au navigateur. */
export const STATS_META = 'stats'
