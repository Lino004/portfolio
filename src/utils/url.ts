/** Adresse telle qu'on l'écrit : sans protocole, « www. » ni barre finale. */
export const displayUrl = (url: string) => url.replace(/^https?:\/\/(www\.)?|\/$/g, '')
