// Deutsch und Englisch stehen im Code direkt nebeneinander: t('Hallo', 'Hello')

export type Sprache = 'de' | 'en';
export type Text = { de: string; en: string };

export const texte = (sprache: Sprache) => (de: string, en: string) => (sprache === 'en' ? en : de);

/** Adresse in der passenden Sprache: /koepfchen/ wird auf Englisch zu /en/koepfchen/ */
export const adresse = (sprache: Sprache) => (pfad: string) => (sprache === 'en' ? `/en${pfad}` : pfad);

export const langesDatum = (sprache: Sprache, d: Date) =>
  d.toLocaleDateString(sprache === 'en' ? 'en-GB' : 'de-DE', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
