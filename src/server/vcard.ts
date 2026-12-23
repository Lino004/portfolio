import type { Identity } from '@/types/content'

/** Texte d'un champ : la virgule et le point-virgule y séparent des valeurs. */
const escapeText = (text: string) => text.replace(/[\\,;]/g, '\\$&').replace(/\n/g, '\\n')

const toVCard = (lines: string[]) =>
  ['BEGIN:VCARD', 'VERSION:3.0', ...lines, 'END:VCARD'].join('\n')

const displayName = ({ name }: Identity) => `FN:${escapeText(name)} (Lin·oo)`
const title = ({ role }: Identity) => `TITLE:${escapeText(role)}`

/** Fiche du QR code, au plus court : chaque octet en moins donne des carrés plus gros, donc plus faciles à scanner. */
export const createShortVCard = (identity: Identity) =>
  toVCard([
    `N:;${escapeText(identity.name)}`,
    displayName(identity),
    title(identity),
    `EMAIL:${identity.email}`,
    `URL:${identity.website}`,
  ])
