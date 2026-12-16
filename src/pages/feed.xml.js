import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';

export async function GET(context) {
  const beitraege = (await getCollection('blog')).sort((a, b) => b.data.datum - a.data.datum);
  return rss({
    title: 'Zoe Wellershausen',
    description: 'Über Programmieren lernen, Game Jams und diese Webseite.',
    site: context.site,
    items: beitraege.map((b) => ({ title: b.data.titel, description: b.data.kurz, pubDate: b.data.datum, link: `/blog/${b.id}/` })),
  });
}
