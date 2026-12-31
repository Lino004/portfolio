import { createHash } from 'node:crypto'
import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import type { Readable } from 'node:stream'
import { pathToFileURL } from 'node:url'
import compression from 'compression'
import express from 'express'
import type { ErrorRequestHandler } from 'express'
import type { ViteDevServer } from 'vite'

type ContentApi = Record<string, (...args: never[]) => Promise<unknown>>
type Contact = (
  body: unknown,
  ip: string,
) => Promise<{ status: number; fields?: Record<string, string> }>
type StatsOptions = { url: string; websiteId: string }
type SiteOptions = { origin: string; stats?: StatsOptions }
type ServerEntry = {
  createContact: (env: NodeJS.ProcessEnv) => Contact
  createContentApi: () => ContentApi
  createSitemap: (origin: string) => string
  readVCard: (api: ContentApi, lang: 'fr' | 'en') => Promise<string>
  readContent: (api: ContentApi, path: string[]) => Promise<unknown>
  render: (
    url: string,
    api: ContentApi,
    site: SiteOptions,
  ) => Promise<
    | { redirect: string }
    | {
        stream: Readable
        status: number
        lang: string
        noindex: boolean
        head: string
        state: () => string
        ctx: { modules?: Set<string> }
      }
  >
}
type SsrManifest = Record<string, string[]>
type Runtime = {
  entry: ServerEntry
  api: ContentApi
  contact: Contact
  manifest?: SsrManifest
  template: (url: string) => Promise<string>
}

const isProd = process.argv.includes('--prod')
const port = Number(process.env.PORT ?? 5173)
const root = import.meta.dirname
const shutdownTimeout = 10_000
// Référencement et mesure d'audience se demandent explicitement : une préproduction oubliée reste invisible.
const isPublic = process.env.SITE_ENV === 'production'
const site: SiteOptions = {
  origin: new URL(process.env.SITE_URL ?? 'https://mhyad.com').origin,
  stats: isPublic ? readStats(process.env) : undefined,
}
// En production, l'envoi simulé se demande explicitement : sinon les messages se perdraient sans bruit.
const env = { MAIL_TRANSPORT: isProd ? 'resend' : 'console', ...process.env }

const app = express()

app.disable('x-powered-by')
// Caddy, sur le même hôte ou le réseau Docker. Sans cela, tous les visiteurs partageraient son IP.
app.set('trust proxy', ['loopback', 'uniquelocal'])
app.use(compression())

const securityHeaders: Record<string, string> = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), geolocation=(), microphone=(), payment=(), usb=()',
  'Cross-Origin-Opener-Policy': 'same-origin',
}
if (isPublic) securityHeaders['Strict-Transport-Security'] = 'max-age=31536000'
else securityHeaders['X-Robots-Tag'] = 'noindex'

app.use((_req, res, next) => {
  res.set(securityHeaders)
  next()
})

/** Umami refuse sans bruit un identifiant invalide : mieux vaut l'apprendre au démarrage. */
function readStats({ STATS_URL, STATS_WEBSITE_ID = '' }: NodeJS.ProcessEnv) {
  if (!STATS_URL) return undefined
  if (!/^[\da-f]{8}(-[\da-f]{4}){3}-[\da-f]{12}$/i.test(STATS_WEBSITE_ID)) {
    throw new Error('STATS_WEBSITE_ID doit être l’identifiant du site dans Umami')
  }
  return { url: new URL(STATS_URL).origin, websiteId: STATS_WEBSITE_ID }
}

/** Les seuls scripts en ligne autorisés sont ceux d'index.html, reconnus à leur empreinte. */
function contentSecurityPolicy(template: string): string {
  const hashes = [...template.matchAll(/<script>([^]*?)<\/script>/g)].map(([, script = '']) => {
    // Le navigateur calcule l'empreinte après avoir normalisé les fins de ligne.
    const source = script.replaceAll('\r\n', '\n')
    return `'sha256-${createHash('sha256').update(source).digest('base64')}'`
  })
  return [
    "default-src 'self'",
    ["script-src 'self'", ...hashes].join(' '),
    // Les composants passent des variables CSS dans des attributs `style`.
    "style-src-attr 'unsafe-inline'",
    ["connect-src 'self'", site.stats?.url].filter(Boolean).join(' '),
    "object-src 'none'",
    "base-uri 'none'",
    "form-action 'self'",
    "frame-ancestors 'none'",
  ].join('; ')
}

let vite: ViteDevServer | undefined
let getRuntime: () => Promise<Runtime>

if (isProd) {
  const clientDir = resolve(root, 'dist/client')

  const template = await readFile(resolve(clientDir, 'index.html'), 'utf-8')
  // Absente en développement : Vite y injecte ses propres scripts et styles en ligne.
  securityHeaders['Content-Security-Policy'] = contentSecurityPolicy(template)
  const manifest = JSON.parse(
    await readFile(resolve(clientDir, '.vite/ssr-manifest.json'), 'utf-8'),
  ) as SsrManifest
  const serverEntry = pathToFileURL(resolve(root, 'dist/server/entry-server.js')).href
  const entry = (await import(serverEntry)) as ServerEntry
  const api = entry.createContentApi()
  const contact = entry.createContact(env)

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

  getRuntime = async () => ({ entry, api, contact, manifest, template: async () => template })
} else {
  const { createServer } = await import('vite')
  const devServer = await createServer({
    root,
    server: { middlewareMode: true },
    appType: 'custom',
  })
  vite = devServer
  app.use(devServer.middlewares)
  // Gardé d'une requête à l'autre pour son compteur : redémarrer après l'avoir modifié.
  let contact: Contact | undefined

  getRuntime = async () => {
    const entry = (await devServer.ssrLoadModule('/src/entry-server.ts')) as ServerEntry
    return {
      entry,
      api: entry.createContentApi(),
      contact: (contact ??= entry.createContact(env)),
      template: async (url) =>
        devServer.transformIndexHtml(url, await readFile(resolve(root, 'index.html'), 'utf-8')),
    }
  }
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

// Écrits par `pnpm build:media` : absents en développement tant qu'il n'a pas tourné.
app.use(
  '/media',
  express.static(resolve(root, 'dist/client/media'), { maxAge: '1h', fallthrough: false }),
)

app.get('/healthz', (_req, res) => {
  res.set('Cache-Control', 'no-store').type('text/plain').send('ok')
})

// Rien n'est interdit, même hors production : un robot doit pouvoir lire le `noindex`.
app.get('/robots.txt', (_req, res) => {
  const rules = 'User-agent: *\nDisallow:\n'
  res
    .set('Cache-Control', 'public, max-age=3600')
    .type('text/plain')
    .send(isPublic ? `${rules}\nSitemap: ${site.origin}/sitemap.xml\n` : rules)
})

app.get('/sitemap.xml', async (_req, res) => {
  const { entry } = await getRuntime()
  res
    .set('Cache-Control', 'public, max-age=3600')
    .type('application/xml')
    .send(entry.createSitemap(site.origin))
})

app.get(['/mouhayad-linoo.vcf', '/en/mouhayad-linoo.vcf'], async (req, res) => {
  const { entry, api } = await getRuntime()
  const vcard = await entry.readVCard(api, req.path.startsWith('/en/') ? 'en' : 'fr')
  res
    .attachment('mouhayad-linoo.vcf')
    .set({ 'Content-Type': 'text/vcard; charset=utf-8', 'Cache-Control': 'public, max-age=3600' })
    .send(vcard)
})

app.get('/api/content/*path', async (req, res, next) => {
  const { entry, api } = await getRuntime()
  const content = await entry.readContent(api, req.params.path)
  if (content === undefined) return next()
  res.set('Cache-Control', 'public, max-age=300').json(content)
})

app.post('/api/contact', express.json({ limit: '10kb' }), async (req, res) => {
  const { contact } = await getRuntime()
  const { status, fields } = await contact(req.body, req.ip ?? '')
  res.status(status).set('Cache-Control', 'no-store')
  if (fields) res.json({ error: 'Champs invalides', fields })
  else res.end()
})

app.use('/api', (_req, res) => {
  res.status(404).set('Cache-Control', 'no-store').json({ error: 'Route inconnue' })
})

app.use(async (req, res, next) => {
  const url = req.originalUrl

  try {
    const { entry, api, manifest, template: loadTemplate } = await getRuntime()
    const template = await loadTemplate(url)
    const [head = '', tail = ''] = template.split('<!--app-html-->')

    const page = await entry.render(url, api, site)
    if ('redirect' in page) return res.redirect(301, page.redirect)
    const { stream, status, lang, noindex, head: pageHead, state, ctx } = page

    res.status(status).set('Content-Type', 'text/html; charset=utf-8')
    if (noindex) res.set('X-Robots-Tag', 'noindex')
    res.write(
      head
        .replace('<html lang="fr">', `<html lang="${lang}">`)
        // Fonction : dans une chaîne de remplacement, un « $& » du contenu serait interprété.
        .replace('<!--app-head-->', () => pageHead),
    )
    res.flush()

    stream.on('error', (error) => {
      vite?.ssrFixStacktrace(error)
      console.error(`[ssr] erreur pendant le streaming de ${url}`, error)
      res.end()
    })
    stream.on('end', () => {
      res.end(
        tail
          .replace('<!--app-state-->', () => state())
          .replace('<!--app-preload-->', () => renderPreloadLinks(ctx.modules, manifest, template)),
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

const errorHandler: ErrorRequestHandler = (error, req, res, next) => {
  if (res.headersSent) return next(error)

  const status = httpStatus(error)
  if (status >= 500) console.error(`[serveur] erreur sur ${req.originalUrl}`, error)
  if (req.originalUrl.startsWith('/api/')) {
    res
      .status(status)
      .set('Cache-Control', 'no-store')
      .json({ error: status >= 500 ? 'Erreur interne' : 'Requête invalide' })
    return
  }
  res
    .status(status)
    .set({ 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' })
    .end(status >= 500 ? '<h1>Erreur interne</h1>' : '<h1>Requête invalide</h1>')
}
app.use(errorHandler)

const server = app.listen(port, (error) => {
  if (error) throw error
  console.log(`[ssr] http://localhost:${port} (${isProd ? 'production' : 'développement'})`)
  if (isProd) {
    const stats = site.stats?.url ?? 'aucune'
    console.log(
      `[ssr] ${site.origin}, référencé : ${isPublic ? 'oui' : 'non'}, audience : ${stats}`,
    )
  }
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
