import { spawn } from 'node:child_process'
import { mkdir, rm } from 'node:fs/promises'
import { resolve } from 'node:path'
import { setTimeout as wait } from 'node:timers/promises'
import { chromium, type Browser } from '@playwright/test'

const PORT = process.env.MEDIA_PORT ?? '4180'
const ORIGIN = `http://localhost:${PORT}`
const root = resolve(import.meta.dirname, '..')
const outDir = resolve(root, 'dist/client/media')

/** Les liens de téléchargement de `src/router/pages.ts` visent ces noms. */
const CVS = ['fullstack', 'frontend', 'backend'].flatMap((profile) => [
  { url: `/cv/${profile}/print`, file: `cv-${profile}.pdf` },
  { url: `/en/resume/${profile}/print`, file: `resume-${profile}.pdf` },
])
const CARDS = [
  { url: '/carte', file: 'carte-mouhayad-linoo.png' },
  { url: '/en/card', file: 'card-mouhayad-linoo.png' },
]
const SHARE_IMAGES = [
  { url: '/', file: 'og-fr.png' },
  { url: '/en', file: 'og-en.png' },
]

/** Recto et verso l'un sous l'autre, à plat, sur le fond clair du site. */
const CARD_STYLE = `
  body * { visibility: hidden; }
  .ln-bcard, .ln-bcard * { visibility: visible; }
  .ln-bcard__shadow, .ln-bcard__glare { display: none; }
  .ln-bcard {
    position: fixed; inset: 0; z-index: 99; width: 720px; height: max-content; margin: 0 !important;
    padding: 20px; background: #f4f5fb; perspective: none;
  }
  .ln-bcard__inner { display: grid; gap: 20px; aspect-ratio: auto; transform: none !important; }
  .ln-bcard__face { position: relative; aspect-ratio: 85 / 55; transform: none; }
`
const SHARE_STYLE = `
  .ln-header, .pf-actions, .ln-skip { display: none !important; }
  .pf-hero { height: 630px; padding-block: 0 !important; }
`

const startServer = async () => {
  const server = spawn(process.execPath, ['server.ts', '--prod'], {
    cwd: root,
    env: { ...process.env, PORT, MAIL_TRANSPORT: 'console' },
    stdio: ['ignore', 'ignore', 'inherit'],
  })
  const deadline = Date.now() + 15_000
  while (server.exitCode === null && Date.now() < deadline) {
    const response = await fetch(`${ORIGIN}/healthz`).catch(() => undefined)
    if (response?.ok) return server
    await wait(100)
  }
  server.kill()
  throw new Error('Le serveur ne répond pas : lancer pnpm build:app avant pnpm build:media')
}

const open = async (
  browser: Browser,
  url: string,
  options: Parameters<Browser['newPage']>[0] = {},
) => {
  // bypassCSP : les captures ajoutent leur propre feuille de style.
  const page = await browser.newPage({ reducedMotion: 'reduce', bypassCSP: true, ...options })
  const response = await page.goto(ORIGIN + url, { waitUntil: 'networkidle' })
  if (!response?.ok()) throw new Error(`${url} a répondu ${response?.status()}`)
  await page.evaluate(() => document.fonts.ready.then(() => undefined))
  return page
}

const printCv = async (browser: Browser, { url, file }: (typeof CVS)[number]) => {
  const page = await open(browser, url)
  // Le titre du document devient celui du PDF.
  await page.evaluate(() => {
    const text = (selector: string) => document.querySelector(selector)?.textContent
    document.title = `${text('h1')} - ${text('.ln-sheet__title')}`
  })
  await page.pdf({ path: resolve(outDir, file), preferCSSPageSize: true, tagged: true })
  await page.close()
}

const captureCard = async (browser: Browser, { url, file }: (typeof CARDS)[number]) => {
  const page = await open(browser, url, {
    viewport: { width: 720, height: 940 },
    deviceScaleFactor: 2,
  })
  await page.addStyleTag({ content: CARD_STYLE })
  await page.locator('.ln-bcard').screenshot({ path: resolve(outDir, file) })
  await page.close()
}

const captureShareImage = async (
  browser: Browser,
  { url, file }: (typeof SHARE_IMAGES)[number],
) => {
  const page = await open(browser, url, {
    viewport: { width: 1200, height: 630 },
    colorScheme: 'dark',
  })
  await page.addStyleTag({ content: SHARE_STYLE })
  await page.screenshot({ path: resolve(outDir, file) })
  await page.close()
}

const server = await startServer()
try {
  await rm(outDir, { recursive: true, force: true })
  await mkdir(outDir, { recursive: true })
  const browser = await chromium.launch()
  try {
    await Promise.all([
      ...CVS.map((cv) => printCv(browser, cv)),
      ...CARDS.map((card) => captureCard(browser, card)),
      ...SHARE_IMAGES.map((image) => captureShareImage(browser, image)),
    ])
  } finally {
    await browser.close()
  }
} finally {
  server.kill()
}
console.log(`${CVS.length + CARDS.length + SHARE_IMAGES.length} fichiers dans dist/client/media`)
