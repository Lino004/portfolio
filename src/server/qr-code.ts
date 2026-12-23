import { encode } from 'uqr'
import type { QrCode } from '@/types/content'

/** QR code en un seul tracé SVG, d'une unité par carré. Le niveau Q tolère le logo posé au centre. */
const createQrCode = (text: string): QrCode => {
  const { data, size } = encode(text, { ecc: 'Q', border: 0 })

  const path = data
    .flatMap((row, y) =>
      // Une bande par suite de carrés noirs, pour un tracé plus court.
      [
        ...row
          .map((dark) => (dark ? '1' : '0'))
          .join('')
          .matchAll(/1+/g),
      ].map(({ index, 0: { length } }) => `M${index} ${y}h${length}v1h-${length}z`),
    )
    .join('')

  return { size, path }
}

export default createQrCode
