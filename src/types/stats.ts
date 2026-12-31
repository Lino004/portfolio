import type { InjectionKey } from 'vue'

export interface StatsOptions {
  /** Origine de l'instance Umami. */
  url: string
  /** Identifiant du site dans Umami, public. */
  websiteId: string
}

export interface Stats {
  page(path: string, title: string): void
  /** Action nommée, sans aucune donnée saisie : « contact/message-envoye ». */
  event(name: string): void
}

/** Fournie par le navigateur seulement, et en production seulement. */
export const STATS_KEY: InjectionKey<Stats> = Symbol('stats')
