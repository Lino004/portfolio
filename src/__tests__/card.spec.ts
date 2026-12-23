// @vitest-environment node
import { encode } from 'uqr'
import { describe, expect, it } from 'vitest'
import createContentApi from '@/server/content'
import createQrCode from '@/server/qr-code'
import { createShortVCard } from '@/server/vcard'
import { LANGS } from '@/types/i18n'

const api = createContentApi()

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
