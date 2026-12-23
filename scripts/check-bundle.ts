import { readFile } from 'node:fs/promises'
import { extname, resolve } from 'node:path'
import { gzipSync } from 'node:zlib'

type Chunk = { file: string; isEntry?: boolean; imports?: string[]; css?: string[] }
type Manifest = Record<string, Chunk>

const BUDGETS: Record<string, number> = { '.js': 80_000, '.css': 15_000 }
const HOME_VIEW = 'src/views/ViewHome.vue'

const dir = resolve(import.meta.dirname, '../dist/client')
const manifest: Manifest = JSON.parse(await readFile(resolve(dir, '.vite/manifest.json'), 'utf-8'))
const entry = Object.keys(manifest).find((key) => manifest[key]?.isEntry)
if (!entry || !manifest[HOME_VIEW])
  throw new Error('Manifeste incomplet : lancer pnpm build:client')

const files = new Set<string>()
const collect = (key: string) => {
  const chunk = manifest[key]
  if (!chunk || files.has(chunk.file)) return
  files.add(chunk.file)
  chunk.css?.forEach((file) => files.add(file))
  chunk.imports?.forEach(collect)
}
collect(entry)
collect(HOME_VIEW)
const html = await readFile(resolve(dir, 'index.html'), 'utf-8')
for (const [, href] of html.matchAll(/<link rel="stylesheet"[^>]* href="\/([^"]+)"/g)) {
  if (href) files.add(href)
}

const kB = (bytes: number) => `${(bytes / 1000).toFixed(1)} kB`
const totals: Record<string, number> = {}
console.log('Chargé par l’accueil (gzip) :')
for (const file of files) {
  const size = gzipSync(await readFile(resolve(dir, file))).length
  const ext = extname(file)
  totals[ext] = (totals[ext] ?? 0) + size
  console.log(`  ${kB(size).padStart(9)}  ${file}`)
}

let failed = false
for (const [ext, budget] of Object.entries(BUDGETS)) {
  const total = totals[ext] ?? 0
  const ok = total <= budget
  failed ||= !ok
  console.log(`${ok ? '✓' : '✗'} ${ext.slice(1).toUpperCase()} ${kB(total)} / ${kB(budget)}`)
}
process.exitCode = failed ? 1 : 0
