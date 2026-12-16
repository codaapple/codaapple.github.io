import { getCollection, type CollectionEntry } from 'astro:content';
import type { Sprache } from './sprache';

export type Beitrag = CollectionEntry<'blog'>;

// Die Blogserie über köpfchen in Lesereihenfolge: deutsche Dateinamen ohne .md.
// Mit demo erscheint unter dem Beitrag etwas zum Ausprobieren.
export const serie: { id: string; demo?: 'offline' | 'stile' | 'bingo' }[] = [
  { id: 'nur-ein-kalender' },
  { id: 'der-assistent' },
  { id: 'einkaufen-im-funkloch', demo: 'offline' },
  { id: 'aufraeumen-auf-bestzeit' },
  { id: 'buecher-und-kraehen' },
  { id: 'sternschnuppen-rueckwaerts', demo: 'stile' },
  { id: 'die-katze-im-bingo', demo: 'bingo' },
  { id: 'ein-komma' },
];

/** Platz in der Serie oder -1. Englische Beiträge zählen über ihr deutsches Gegenstück. */
export const platz = (b: Beitrag) =>
  serie.findIndex((s) => s.id === b.id || (b.data.sprache === 'en' && s.id === b.data.uebersetzung));

/** Alle Beiträge, neueste zuerst. Entwürfe erscheinen nur lokal bei "npm run dev". */
export async function beitraege(sprache?: Sprache) {
  const alle = await getCollection(
    'blog',
    (b) => (import.meta.env.DEV || !b.data.entwurf) && (!sprache || b.data.sprache === sprache)
  );
  return alle.sort((a, b) => +b.data.datum - +a.data.datum || platz(a) - platz(b));
}

/** Derselbe Beitrag in der anderen Sprache. Es reicht, wenn einer der beiden den anderen nennt. */
export const andereSprache = (b: Beitrag, alle: Beitrag[]) =>
  alle.find((x) => x.id === b.data.uebersetzung || x.data.uebersetzung === b.id);
