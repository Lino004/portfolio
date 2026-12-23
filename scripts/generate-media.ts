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
  const page = await browser.newPage({ reducedMotion: 'reduce', ...options })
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

const server = await startServer()
try {
  await rm(outDir, { recursive: true, force: true })
  await mkdir(outDir, { recursive: true })
  const browser = await chromium.launch()
  try {
    await Promise.all(CVS.map((cv) => printCv(browser, cv)))
  } finally {
    await browser.close()
  }
} finally {
  server.kill()
}
console.log(`${CVS.length} fichiers dans dist/client/media`)
