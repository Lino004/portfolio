// @vitest-environment node
import { readFile } from 'node:fs/promises'
import { describe, expect, it } from 'vitest'

const css = await readFile('src/assets/styles/tokens.css', 'utf-8')

const parseBlock = (selector: string) => {
  const start = css.indexOf(`${selector} {`)
  if (start < 0) throw new Error(`Bloc introuvable : ${selector}`)
  const body = css.slice(css.indexOf('{', start) + 1, css.indexOf('}', start))
  return Object.fromEntries(
    [...body.matchAll(/([\w-]+):\s*([^;]+);/g)].map(([, name = '', value = '']) => [name, value]),
  )
}

const luminance = (hex: string) => {
  const [r = 0, g = 0, b = 0] = [1, 3, 5]
    .map((start) => parseInt(hex.slice(start, start + 2), 16) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
const contrast = (a: string, b: string) => {
  const [light = 0, dark = 0] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (light + 0.05) / (dark + 0.05)
}

const dark = parseBlock(':root')
const light = parseBlock(":root[data-theme='light']")
const THEMES: Record<string, Record<string, string>> = {
  sombre: dark,
  clair: { ...dark, ...light },
}

const TEXTS = ['--ink', '--muted', '--muted2', '--faint', '--accent-text', '--green', '--error']
const BACKGROUNDS = ['--bg', '--grad-top', '--grad-mid', '--card', '--footer']

describe('tokens', () => {
  it('écrit le même thème clair pour la préférence système et le choix manuel', () => {
    expect(parseBlock(":root:not([data-theme='dark'])")).toEqual(light)
  })

  it.each(Object.keys(THEMES))('garde un contraste AA en thème %s', (name) => {
    const theme = THEMES[name] ?? {}
    const failures = TEXTS.flatMap((text) =>
      BACKGROUNDS.map((background) => ({
        pair: `${text} sur ${background}`,
        ratio: contrast(theme[text] ?? '', theme[background] ?? ''),
      })),
    ).filter(({ ratio }) => !(ratio >= 4.5))

    expect(failures).toEqual([])
  })
})
