import { getCollection } from 'astro:content';

/** Alle Beiträge, neueste zuerst. Entwürfe erscheinen nur lokal bei "npm run dev". */
export async function beitraege(sprache?: 'de' | 'en') {
  const alle = await getCollection(
    'blog',
    (b) => (import.meta.env.DEV || !b.data.entwurf) && (!sprache || b.data.sprache === sprache)
  );
  return alle.sort((a, b) => +b.data.datum - +a.data.datum);
}
