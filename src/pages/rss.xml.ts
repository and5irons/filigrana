import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { sito } from '../sito';

export async function GET() {
  const articoli = await getCollection('articoli');
  return rss({
    title: sito.nome,
    description: sito.frase,
    site: sito.url,
    items: articoli.map((c) => ({ title: c.data.titolo, description: c.data.sommario, pubDate: c.data.data, link: `/${c.id}.html` })),
    trailingSlash: false,
  });
}
