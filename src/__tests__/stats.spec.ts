import { describe, expect, it } from 'vitest'
import { linkEvent } from '@/api/stats'

const link = (href: string, attributes: { download?: string } = {}) =>
  Object.assign(document.createElement('a'), { href, ...attributes })

describe('événements des liens', () => {
  it.each([
    ['/media/cv-fullstack.pdf', 'telechargement/cv-fullstack.pdf'],
    ['/media/resume-backend.pdf', 'telechargement/resume-backend.pdf'],
    ['/en/mouhayad-linoo.vcf', 'telechargement/en/mouhayad-linoo.vcf'],
  ])('%s est un téléchargement', (href, name) => {
    expect(linkEvent(link(href, { download: 'fichier' }))).toBe(name)
  })

  it.each([
    ['https://www.linkedin.com/in/lino004', 'profil/linkedin'],
    ['https://github.com/lino004', 'profil/github'],
    ['https://gitlab.com/lino004', 'profil/gitlab'],
  ])('%s est un profil', (href, name) => {
    expect(linkEvent(link(href))).toBe(name)
  })

  it.each(['/cv', 'mailto:lino004@mhyad.com', 'https://github.com.exemple.fr/'])(
    '%s n’est pas suivi',
    (href) => {
      expect(linkEvent(link(href))).toBeUndefined()
    },
  )
})
