/** Réglages lus au démarrage du serveur : la même image sert en préproduction et en production. */
export interface SiteOptions {
  /** Origine publique, sans barre finale : « https://mhyad.com ». */
  origin: string
}
