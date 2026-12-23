import type { Page } from '@playwright/test'

// Vue pose __vue_app__ sur le conteneur à la fin du mount() : signal précis, en dev comme en prod.
export const hydrated = (page: Page) =>
  page.waitForFunction(() => '__vue_app__' in (document.querySelector('#app') ?? {}))

// À appeler avant la navigation. Même en production, Vue signale les écarts d'hydratation.
export const collectMismatches = (page: Page) => {
  const messages: string[] = []
  page.on('console', (message) => {
    if (/hydration|mismatch/i.test(message.text())) messages.push(message.text())
  })
  return messages
}
