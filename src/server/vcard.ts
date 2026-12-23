import type { ContentApi, Identity } from '@/types/content'
import type { Lang } from '@/types/i18n'

/** Texte d'un champ : la virgule et le point-virgule y séparent des valeurs. */
const escapeText = (text: string) => text.replace(/[\\,;]/g, '\\$&').replace(/\n/g, '\\n')

const toVCard = (lines: string[], newline: string) =>
  ['BEGIN:VCARD', 'VERSION:3.0', ...lines, 'END:VCARD'].join(newline)

const displayName = ({ name }: Identity) => `FN:${escapeText(name)} (Lin·oo)`
const title = ({ role }: Identity) => `TITLE:${escapeText(role)}`

/** Fiche à télécharger. */
export const createVCard = (identity: Identity) => {
  const [city = '', country = ''] = identity.location.split(', ')

  const vcard = toVCard(
    [
      `N:;${escapeText(identity.name)};;;`,
      displayName(identity),
      'NICKNAME:Lin·oo',
      title(identity),
      `EMAIL;TYPE=INTERNET:${identity.email}`,
      `URL:${identity.website}`,
      ...identity.links.map(({ id, url }) => `X-SOCIALPROFILE;TYPE=${id}:${url}`),
      `ADR;TYPE=WORK:;;;${escapeText(city)};;;${escapeText(country)}`,
      `NOTE:${escapeText(identity.techs)}`,
    ],
    '\r\n',
  )
  return `${vcard}\r\n`
}

/** Fiche du QR code, au plus court : chaque octet en moins donne des carrés plus gros, donc plus faciles à scanner. */
export const createShortVCard = (identity: Identity) =>
  toVCard(
    [
      `N:;${escapeText(identity.name)}`,
      displayName(identity),
      title(identity),
      `EMAIL:${identity.email}`,
      `URL:${identity.website}`,
    ],
    '\n',
  )

export const readVCard = async (api: ContentApi, lang: Lang) =>
  createVCard((await api.getCard(lang)).identity)
