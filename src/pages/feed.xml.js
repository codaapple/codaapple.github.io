import rss from '@astrojs/rss';
import { beitraege as ladeBeitraege } from '../data/blog';

export const feed = (sprache, beschreibung) => async (context) =>
  rss({
    title: 'Zoe Wellershausen',
    description: beschreibung,
    site: context.site,
    customData: `<language>${sprache}</language>`,
    items: (await ladeBeitraege(sprache)).map((b) => ({ title: b.data.titel, description: b.data.kurz, pubDate: b.data.datum, link: `/blog/${b.id}/` })),
  });

export const GET = feed('de', 'Über köpfchen, Programmieren lernen, Game Jams und diese Webseite.');
