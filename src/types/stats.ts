import type { InjectionKey } from 'vue'

export interface Stats {
  page(path: string, title: string): void
  /** Action nommée, sans aucune donnée saisie : « contact/message-envoye ». */
  event(name: string): void
}

/** Fournie par le navigateur seulement, et en production seulement. */
export const STATS_KEY: InjectionKey<Stats> = Symbol('stats')
