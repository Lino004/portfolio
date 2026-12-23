// @vitest-environment node
import { createSSRApp, h, type Component } from 'vue'
import { createMemoryHistory } from 'vue-router'
import { renderToString } from 'vue/server-renderer'
import { describe, expect, it } from 'vitest'
import BaseButton from '@/components/base/BaseButton.vue'
import BaseChip from '@/components/base/BaseChip.vue'
import SectionHeading from '@/components/base/SectionHeading.vue'
import createAppRouter from '@/router'

const renderComponent = async (component: Component, props: Record<string, unknown>) => {
  const router = createAppRouter(createMemoryHistory())
  await router.push('/')
  const app = createSSRApp({ render: () => h(component, props, () => 'Libellé') })
  return renderToString(app.use(router))
}

describe('BaseButton', () => {
  it('rend un bouton sans destination', async () => {
    const html = await renderComponent(BaseButton, {})

    expect(html).toMatch(/^<button /)
    expect(html).toContain('type="button"')
    expect(html).toContain('class="ln-btn ln-btn--primary"')
  })

  it('rend un lien interne, sans aria-current même vers la page affichée', async () => {
    const html = await renderComponent(BaseButton, { to: '/', variant: 'outline', size: 'lg' })

    expect(html).toContain('href="/"')
    expect(html).toContain('ln-btn--outline ln-btn--lg')
    expect(html).not.toContain('aria-current')
  })

  it('ouvre un site externe dans un nouvel onglet, pas un fichier du site', async () => {
    const external = await renderComponent(BaseButton, { href: 'https://example.com', glyph: '↗' })
    const file = await renderComponent(BaseButton, { href: '/media/cv.pdf' })

    expect(external).toContain('target="_blank" rel="noopener"')
    expect(external).toContain('<span class="ln-btn__glyph" aria-hidden="true">↗</span>')
    expect(file).not.toContain('target=')
  })
})

describe('BaseChip', () => {
  it('compose balise, variante, taille et point', async () => {
    const html = await renderComponent(BaseChip, {
      as: 'li',
      variant: 'on-accent',
      small: true,
      dot: true,
    })

    expect(html).toMatch(/^<li class="ln-chip ln-chip--on-accent ln-chip--sm"/)
    expect(html).toContain('ln-chip__dot')
  })
})

describe('SectionHeading', () => {
  it('numérote la section et porte l’id du titre', async () => {
    const html = await renderComponent(SectionHeading, {
      index: 2,
      label: 'Stack',
      title: 'Les outils',
      titleId: 'stack-title',
    })

    expect(html).toContain('02 - Stack')
    expect(html).toContain('<h2 id="stack-title" class="ln-h2">Les outils</h2>')
  })
})
