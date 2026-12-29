const ENTITIES: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }

export const escapeHtml = (text: string) => text.replace(/[&<>"]/g, (char) => ENTITIES[char] ?? '')

/** Bloc de données : le navigateur ne l'exécute pas. */
export const jsonScript = (type: string, value: unknown, id?: string) => {
  // Le JSON contient les 6 caractères \u003c, jamais « < » : impossible de fermer la balise.
  const json = JSON.stringify(value).replace(/</g, '\\u003c')
  return `<script type="${type}"${id ? ` id="${id}"` : ''}>${json}</script>`
}
