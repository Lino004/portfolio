// @vitest-environment node
import { encode } from 'uqr'
import { describe, expect, it } from 'vitest'
import createContentApi from '@/server/content'
import createQrCode from '@/server/qr-code'
import { createShortVCard, createVCard, readVCard } from '@/server/vcard'
import { LANGS } from '@/types/i18n'

const api = createContentApi()

describe('vCard', () => {
  it('décrit le contact, dans la langue demandée', async () => {
    const [fr, en] = await Promise.all([readVCard(api, 'fr'), readVCard(api, 'en')])

    expect(fr.split('\r\n')).toEqual([
      'BEGIN:VCARD',
      'VERSION:3.0',
      'N:;Mouhayad;;;',
      'FN:Mouhayad (Lin·oo)',
      'NICKNAME:Lin·oo',
      'TITLE:Développeur Fullstack Senior',
      'EMAIL;TYPE=INTERNET:lino004@mhyad.com',
      'URL:https://mhyad.com',
      'X-SOCIALPROFILE;TYPE=linkedin:https://www.linkedin.com/in/lino004',
      'X-SOCIALPROFILE;TYPE=github:https://github.com/lino004',
      'X-SOCIALPROFILE;TYPE=gitlab:https://gitlab.com/lino004',
      'ADR;TYPE=WORK:;;;Dakar;;;Sénégal',
      'NOTE:Vue.js · Node.js · .NET',
      'END:VCARD',
      '',
    ])
    expect(en).toContain('TITLE:Senior Fullstack Developer')
    expect(en).toContain(';;;Dakar;;;Senegal')
  })

  it('échappe les séparateurs et les sauts de ligne', async () => {
    const { identity } = await api.getCard('fr')

    const vcard = createVCard({ ...identity, role: 'Dev; front, back\\\nEMAIL:autre@exemple.com' })

    expect(vcard).toContain('TITLE:Dev\\; front\\, back\\\\\\nEMAIL:autre@exemple.com\r\n')
    expect(vcard.match(/^EMAIL/gm)).toHaveLength(1)
  })
})

describe('QR code', () => {
  it('trace exactement les carrés noirs', () => {
    const { data } = encode('Lin·oo', { ecc: 'Q', border: 0 })
    const { size, path } = createQrCode('Lin·oo')

    const drawn = Array.from({ length: size }, () => Array<boolean>(size).fill(false))
    for (const [, x, y, length] of path.matchAll(/M(\d+) (\d+)h(\d+)v1h-\3z/g)) {
      drawn[Number(y)]?.fill(true, Number(x), Number(x) + Number(length))
    }

    expect(drawn).toEqual(data)
  })

  it.each(LANGS)('contient la vCard courte en %s, assez petite pour être scannée', async (lang) => {
    const { identity, qr } = await api.getCard(lang)

    expect(qr).toEqual(createQrCode(createShortVCard(identity)))
    expect(createShortVCard(identity)).toContain('EMAIL:lino004@mhyad.com')
    // Version 10 : au-delà, les carrés deviennent trop fins sur un téléphone.
    expect(qr.size).toBeLessThanOrEqual(57)
  })
})
