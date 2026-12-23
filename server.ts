import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import type { Readable } from 'node:stream'
import { pathToFileURL } from 'node:url'
import compression from 'compression'
import express from 'express'
import type { ErrorRequestHandler } from 'express'
import type { ViteDevServer } from 'vite'

type ServerEntry = {
  render: (url: string) => Promise<{
    stream: Readable
    status: number
    lang: string
    ctx: { modules?: Set<string> }
  }>
}
type SsrManifest = Record<string, string[]>
type Runtime = {
  entry: ServerEntry
  manifest?: SsrManifest
  template: (url: string) => Promise<string>
}

const isProd = process.argv.includes('--prod')
const port = Number(process.env.PORT ?? 5173)
const root = import.meta.dirname
const shutdownTimeout = 10_000

const app = express()

app.disable('x-powered-by')
app.use(compression())

let vite: ViteDevServer | undefined
let getRuntime: () => Promise<Runtime>

if (isProd) {
  const clientDir = resolve(root, 'dist/client')

  const template = await readFile(resolve(clientDir, 'index.html'), 'utf-8')
  const manifest = JSON.parse(
    await readFile(resolve(clientDir, '.vite/ssr-manifest.json'), 'utf-8'),
  ) as SsrManifest
  const serverEntry = pathToFileURL(resolve(root, 'dist/server/entry-server.js')).href
  const entry = (await import(serverEntry)) as ServerEntry

  app.use(
    '/assets',
    express.static(resolve(clientDir, 'assets'), {
      immutable: true,
      maxAge: '1y',
      fallthrough: false,
    }),
  )
  app.get('/index.html', (_req, res) => res.redirect(301, '/'))
  app.use(express.static(clientDir, { index: false }))

  getRuntime = async () => ({ entry, manifest, template: async () => template })
} else {
  const { createServer } = await import('vite')
  const devServer = await createServer({
    root,
    server: { middlewareMode: true },
    appType: 'custom',
  })
  vite = devServer
  app.use(devServer.middlewares)

  getRuntime = async () => ({
    entry: (await devServer.ssrLoadModule('/src/entry-server.ts')) as ServerEntry,
    template: async (url) =>
      devServer.transformIndexHtml(url, await readFile(resolve(root, 'index.html'), 'utf-8')),
  })
}

function renderPreloadLinks(
  modules: Set<string> | undefined,
  manifest: SsrManifest | undefined,
  template: string,
): string {
  if (!modules || !manifest) return ''

  const files = new Set<string>()
  for (const id of modules) {
    for (const file of manifest[id] ?? []) files.add(file)
  }

  return [...files]
    .filter((file) => file.endsWith('.js') && !template.includes(file))
    .map((file) => `<link rel="modulepreload" crossorigin href="${file}">`)
    .join('')
}

app.get('/healthz', (_req, res) => {
  res.set('Cache-Control', 'no-store').type('text/plain').send('ok')
})

app.use(async (req, res, next) => {
  const url = req.originalUrl

  try {
    const { entry, manifest, template: loadTemplate } = await getRuntime()
    const template = await loadTemplate(url)
    const [head = '', tail = ''] = template.split('<!--app-html-->')

    const { stream, status, lang, ctx } = await entry.render(url)

    res.status(status).set('Content-Type', 'text/html; charset=utf-8')
    res.write(head.replace('<html lang="fr">', `<html lang="${lang}">`))
    res.flush()

    stream.on('error', (error) => {
      vite?.ssrFixStacktrace(error)
      console.error(`[ssr] erreur pendant le streaming de ${url}`, error)
      res.end()
    })
    stream.on('end', () => {
      res.end(
        tail.replace('<!--app-preload-->', renderPreloadLinks(ctx.modules, manifest, template)),
      )
    })
    res.on('close', () => stream.destroy())

    stream.pipe(res, { end: false })
  } catch (error) {
    if (error instanceof Error) vite?.ssrFixStacktrace(error)
    next(error)
  }
})

const httpStatus = (error: unknown): number =>
  error instanceof Error && 'status' in error && typeof error.status === 'number'
    ? error.status
    : 500

const errorHandler: ErrorRequestHandler = (error, _req, res, next) => {
  if (res.headersSent) return next(error)

  const status = httpStatus(error)
  if (status >= 500) console.error('[ssr] erreur avant le rendu', error)
  res
    .status(status)
    .set({ 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' })
    .end(status >= 500 ? '<h1>Erreur interne</h1>' : '<h1>Requête invalide</h1>')
}
app.use(errorHandler)

const server = app.listen(port, (error) => {
  if (error) throw error
  console.log(`[ssr] http://localhost:${port} (${isProd ? 'production' : 'développement'})`)
})

const shutdown = (signal: NodeJS.Signals) => {
  console.log(`[ssr] ${signal} reçu : fin des requêtes en cours, puis arrêt`)
  setTimeout(() => {
    console.error('[ssr] arrêt forcé après', shutdownTimeout, 'ms')
    process.exit(1)
  }, shutdownTimeout).unref()
  server.close(() => {
    void vite?.close()
    process.exit(0)
  })
}

process.once('SIGTERM', shutdown)
process.once('SIGINT', shutdown)
