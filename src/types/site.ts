/** Réglages lus au démarrage du serveur : la même image sert en préproduction et en production. */
export interface SiteOptions {
  /** Origine publique, sans barre finale : « https://mhyad.com ». */
  origin: string
  /** Adresse de GoatCounter ; absente, rien n'est mesuré. */
  statsUrl?: string
}

/** Balise `<meta>` par laquelle le serveur transmet `statsUrl` au navigateur. */
export const STATS_META = 'stats-url'
