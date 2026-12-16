import rss from '@astrojs/rss';
import { beitraege as ladeBeitraege } from '../data/blog';

export async function GET(context) {
  const beitraege = await ladeBeitraege();
  return rss({
    title: 'Zoe Wellershausen',
    description: 'Über Programmieren lernen, Game Jams und diese Webseite.',
    site: context.site,
    items: beitraege.map((b) => ({ title: b.data.titel, description: b.data.kurz, pubDate: b.data.datum, link: `/blog/${b.id}/` })),
  });
}
